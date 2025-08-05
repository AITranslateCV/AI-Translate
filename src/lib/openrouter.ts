import OpenAI from 'openai'
import { TranslationRequest, TranslationResponse, OpenRouterResponse } from '@/types'

// Initialize OpenRouter client (only on server-side)
function getOpenAIClient() {
  if (typeof window !== 'undefined') {
    throw new Error('OpenAI client should only be used on the server side')
  }

  return new OpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: process.env.OPENROUTER_API_KEY,
    defaultHeaders: {
      "HTTP-Referer": "https://aitranslate.cv",
      "X-Title": "AI Translate CV",
    },
  })
  
}

// Available models configuration
// Business model configuration
const BUSINESS_CONFIG = {
  // Enterprise plan as baseline: $49.99/month = 75,000 credits
  baselineCostPerCredit: 49.99 / 75000, // $0.000667 per credit

  // Operational costs
  operationalCosts: {
    serverCosts: 0.15,      // 15% for server infrastructure
    domainAndCDN: 0.02,     // 2% for domain, CDN, etc.
    maintenance: 0.08,      // 8% for maintenance and support
    development: 0.10,      // 10% for ongoing development
  },

  // Marketing and business costs
  marketingCosts: {
    paidAdvertising: 0.40,  // 40% for paid promotion (Google Ads, social media, etc.)
    contentMarketing: 0.08, // 8% for content creation and SEO
    partnerships: 0.05,     // 5% for business partnerships and affiliates
  },

  // Risk management
  riskFactors: {
    apiPriceInflation: 0.30, // 30% buffer for API price increases
    promotionalReserve: 0.20, // 20% reserve for future discounts and promotions
    marketCompetition: 0.15,  // 15% buffer for competitive pricing pressure
  },

  // Profit margins
  profitMargin: 0.25,       // 25% net profit margin

  // Total markup calculation
  get totalMarkup() {
    const operational = Object.values(this.operationalCosts).reduce((a, b) => a + b, 0)
    const marketing = Object.values(this.marketingCosts).reduce((a, b) => a + b, 0)
    const risk = Object.values(this.riskFactors).reduce((a, b) => a + b, 0)

    // Total: 35% operational + 53% marketing + 65% risk + 25% profit = 178%
    return operational + marketing + risk + this.profitMargin
  },

  // Final cost per credit including all costs, risks, and profit
  get finalCostPerCredit() {
    // $0.000667 * (1 + 1.78) = $0.000667 * 2.78 = $0.001854
    return this.baselineCostPerCredit * (1 + this.totalMarkup)
  }
}

export const TRANSLATION_MODELS = {
  // Free tier model
  'google/gemma-3-4b-it': {
    id: 'google/gemma-3-4b-it',
    name: 'Gemma 3 4B',
    provider: 'Google',
    tier: 'free' as const,
    description: 'Free multimodal model with vision-language support and 140+ languages',
    inputCostPer1M: 0.02, // $0.02/M input tokens
    outputCostPer1M: 0.04, // $0.04/M output tokens
    maxTokens: 131072, // 131k context
    capabilities: ['text-translation', 'context-aware', 'multimodal', 'multilingual'],
    // Free model credit calculation
    creditCalculation: {
      type: 'token_based',
      tokensPerCredit: 80, // More conservative to account for higher pricing
      minimumCredits: 2,   // Increased minimum to protect margins
    },
  },

  // Premium tier models
  'google/gemini-2.5-flash-lite-preview-06-17': {
    id: 'google/gemini-2.5-flash-lite-preview-06-17',
    name: 'Gemini 2.5 Flash Lite',
    provider: 'Google',
    tier: 'premium' as const,
    description: 'Ultra-low latency reasoning model optimized for speed and efficiency',
    inputCostPer1M: 0.10, // $0.10/M input tokens
    outputCostPer1M: 0.40, // $0.40/M output tokens
    maxTokens: 1048576, // 1M context
    capabilities: ['text-translation', 'context-aware', 'fast-reasoning', 'low-latency'],
    creditCalculation: {
      type: 'cost_based',
      costPerCredit: BUSINESS_CONFIG.finalCostPerCredit, // $0.001854
      minimumCredits: 15, // Fixed: Increased to ensure premium models cost more than free
      roundingMode: 'up', // Always round up to protect margins
    },
  },
  'google/gemini-2.5-flash': {
    id: 'google/gemini-2.5-flash',
    name: 'Gemini 2.5 Flash',
    provider: 'Google',
    tier: 'premium' as const,
    description: 'Advanced reasoning model for coding, mathematics, and scientific tasks',
    inputCostPer1M: 0.30, // $0.30/M input tokens
    outputCostPer1M: 2.50, // $2.50/M output tokens
    imageCostPer1K: 1.238, // $1.238/K input images
    maxTokens: 1048576, // 1M context
    capabilities: ['text-translation', 'context-aware', 'advanced-reasoning', 'multimodal', 'technical-translation'],
    creditCalculation: {
      type: 'cost_based',
      costPerCredit: BUSINESS_CONFIG.finalCostPerCredit,
      minimumCredits: 15, // Increased for higher-cost model
      roundingMode: 'up',
    },
  },
  'anthropic/claude-sonnet-4': {
    id: 'anthropic/claude-sonnet-4',
    name: 'Claude Sonnet 4',
    provider: 'Anthropic',
    tier: 'premium' as const,
    description: 'State-of-the-art coding and reasoning with enhanced precision',
    inputCostPer1M: 3.00, // $3/M input tokens
    outputCostPer1M: 15.00, // $15/M output tokens
    imageCostPer1K: 4.80, // $4.80/K input images
    maxTokens: 200000, // 200k context
    capabilities: ['text-translation', 'context-aware', 'advanced-reasoning', 'coding', 'technical-translation'],
    creditCalculation: {
      type: 'cost_based',
      costPerCredit: BUSINESS_CONFIG.finalCostPerCredit,
      minimumCredits: 50, // Much higher for premium models
      roundingMode: 'up',
    },
  },
  'openai/gpt-4.1': {
    id: 'openai/gpt-4.1',
    name: 'GPT-4.1',
    provider: 'OpenAI',
    tier: 'premium' as const,
    description: 'Flagship model for advanced instruction following and software engineering',
    inputCostPer1M: 2.00, // Starting at $2/M input tokens
    outputCostPer1M: 8.00, // Starting at $8/M output tokens
    maxTokens: 1047576, // ~1M context
    capabilities: ['text-translation', 'context-aware', 'advanced-reasoning', 'coding', 'long-context'],
    creditCalculation: {
      type: 'cost_based',
      costPerCredit: BUSINESS_CONFIG.finalCostPerCredit,
      minimumCredits: 30, // Increased for flagship model
      roundingMode: 'up',
    },
  },
  'x-ai/grok-4': {
    id: 'x-ai/grok-4',
    name: 'Grok 4',
    provider: 'xAI',
    tier: 'premium' as const,
    description: 'Latest reasoning model with parallel tool calling and structured outputs',
    inputCostPer1M: 3.00, // Starting at $3/M input tokens
    outputCostPer1M: 15.00, // Starting at $15/M output tokens
    maxTokens: 256000, // 256k context
    capabilities: ['text-translation', 'context-aware', 'advanced-reasoning', 'tool-calling', 'multimodal'],
    creditCalculation: {
      type: 'cost_based',
      costPerCredit: BUSINESS_CONFIG.finalCostPerCredit,
      minimumCredits: 50, // High minimum for premium model
      roundingMode: 'up',
    },
  },
}

// Calculate model cost based on new pricing structure
function calculateModelCost(totalTokens: number, inputTokens: number, model: any): number {
  if (!model.inputCostPer1M || !model.outputCostPer1M) {
    return 0
  }

  const outputTokens = totalTokens - inputTokens
  const inputCost = (inputTokens / 1000000) * model.inputCostPer1M
  const outputCost = (outputTokens / 1000000) * model.outputCostPer1M

  return inputCost + outputCost
}

// Calculate credits based on model configuration and business rules
export function calculateCreditsFromModel(totalTokens: number, inputTokens: number, modelId: string): number {
  const model = TRANSLATION_MODELS[modelId as keyof typeof TRANSLATION_MODELS]
  if (!model) {
    // Fallback for unknown models
    return Math.max(1, Math.ceil(totalTokens / 100))
  }

  return calculateCreditsFromCost(totalTokens, inputTokens, model)
}

function calculateCreditsFromCost(totalTokens: number, inputTokens: number, model: any): number {
  const creditConfig = model.creditCalculation

  if (!creditConfig) {
    // Fallback for models without credit configuration
    return Math.max(1, Math.ceil(totalTokens / 100))
  }

  if (creditConfig.type === 'token_based') {
    // For free models: token-based calculation
    const credits = Math.ceil(totalTokens / creditConfig.tokensPerCredit)
    return Math.max(creditConfig.minimumCredits, credits)
  }

  if (creditConfig.type === 'cost_based') {
    // For premium models: cost-based calculation
    const apiCost = calculateModelCost(totalTokens, inputTokens, model)
    const credits = apiCost / creditConfig.costPerCredit

    const finalCredits = creditConfig.roundingMode === 'up'
      ? Math.ceil(credits)
      : Math.round(credits)

    return Math.max(creditConfig.minimumCredits, finalCredits)
  }

  return 1 // Fallback
}

// Create translation prompt
function createTranslationPrompt(
  sourceText: string,
  sourceLanguage: string,
  targetLanguage: string
): string {
  return `You are a professional translator with expertise in ${sourceLanguage} and ${targetLanguage}. Provide a comprehensive translation analysis for the following text.

Source text (${sourceLanguage}): "${sourceText}"
Target language: ${targetLanguage}

Provide a detailed translation response with the following information:

1. **Primary Translation**: The most accurate and natural translation
2. **Alternative Translations**: 2-3 alternative ways to express the same meaning
3. **Literal Translation**: Word-for-word translation for reference
4. **Formal Translation**: More formal/professional version if different from primary
5. **Informal Translation**: More casual/colloquial version if different from primary
6. **Context Analysis**: Explanation of cultural context, idioms, or special considerations
7. **Grammar Notes**: Key grammatical structures or transformations used
8. **Tone Analysis**: Description of the tone (formal, casual, technical, etc.)
9. **Confidence Score**: Your confidence in the translation accuracy (1-10 scale)
10. **Usage Examples**: Brief examples of how the translation might be used

Respond in the following JSON format:
{
  "primary": "main translation here",
  "alternatives": ["alternative 1", "alternative 2", "alternative 3"],
  "literal": "word-for-word translation",
  "formal": "formal version (if different from primary)",
  "informal": "informal version (if different from primary)",
  "context": "cultural context and considerations",
  "grammar": "grammatical analysis and notes",
  "tone": "tone description (formal/informal/technical/etc)",
  "confidence": 9.2,
  "examples": ["usage example 1", "usage example 2"],
  "notes": "additional translator notes"
}

IMPORTANT:
- Respond with ONLY the JSON object, no additional text before or after
- Ensure all strings are properly escaped with double quotes
- Do not include any explanations, comments, or markdown formatting
- The response must be valid, parseable JSON`
}

// Translate text using OpenRouter
export async function translateText(request: TranslationRequest): Promise<TranslationResponse> {
  try {
    const openai = getOpenAIClient()

    const model = TRANSLATION_MODELS[request.modelId as keyof typeof TRANSLATION_MODELS]
    if (!model) {
      throw new Error(`Model ${request.modelId} not found`)
    }

    const prompt = createTranslationPrompt(
      request.sourceText,
      request.sourceLanguage,
      request.targetLanguage
    )

    const completion = await openai.chat.completions.create({
      model: request.modelId,
      messages: [
        {
          role: "user",
          content: prompt
        }
      ],
      max_tokens: Math.min(model.maxTokens, 2048),
      temperature: 0.3, // Lower temperature for more consistent translations
    }) as OpenRouterResponse

    const responseContent = completion.choices[0]?.message?.content
    if (!responseContent) {
      throw new Error('No response content received')
    }

    // Clean and parse the JSON response
    let parsedResponse
    try {
      // First, try to parse the response as-is
      parsedResponse = JSON.parse(responseContent)
    } catch (initialParseError) {
      // If that fails, try to extract JSON from the response
      try {
        // Look for JSON object in the response (handles cases where AI adds extra text)
        const jsonMatch = responseContent.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          parsedResponse = JSON.parse(jsonMatch[0]);
        } else {
          throw new Error('No JSON object found in response');
        }
      } catch (secondParseError) {
        // If both attempts fail, use the fallback logic
        console.error('Failed to parse JSON response:', initialParseError)
        console.error('Raw response content:', responseContent)

        // Try to extract just the translation if it's a simple response
        let extractedTranslation = responseContent

        // If the response looks like it contains JSON, try to extract the primary translation
        if (responseContent.includes('"primary"') || responseContent.includes('"translation"')) {
          // Try to extract the primary translation value using regex
          const primaryMatch = responseContent.match(/"primary"\s*:\s*"([^"]+)"/);
          if (primaryMatch) {
            extractedTranslation = primaryMatch[1];
          } else {
            // If no primary found, try translation field
            const translationMatch = responseContent.match(/"translation"\s*:\s*"([^"]+)"/);
            if (translationMatch) {
              extractedTranslation = translationMatch[1];
            }
          }
        }

        // Fallback if JSON parsing fails - but don't show raw JSON
        return {
          primary: extractedTranslation,
          translation: extractedTranslation, // Legacy support
          confidence: 7.0,
          modelUsed: request.modelId,
          tokensUsed: completion.usage?.total_tokens || 0,
          cost: calculateModelCost(completion.usage?.total_tokens || 0, completion.usage?.prompt_tokens || 0, model),
          alternatives: [],
          context: 'Note: The AI response could not be fully parsed. Only the main translation is shown.',
        }
      }
    }

    return {
      primary: parsedResponse.primary || parsedResponse.translation || responseContent,
      alternatives: parsedResponse.alternatives || [],
      literal: parsedResponse.literal,
      formal: parsedResponse.formal,
      informal: parsedResponse.informal,
      context: parsedResponse.context,
      grammar: parsedResponse.grammar,
      tone: parsedResponse.tone,
      confidence: parsedResponse.confidence || 7.0,
      examples: parsedResponse.examples || [],
      notes: parsedResponse.notes,
      translation: parsedResponse.primary || parsedResponse.translation || responseContent, // Legacy support
      modelUsed: request.modelId,
      tokensUsed: completion.usage?.total_tokens || 0,
      cost: calculateModelCost(completion.usage?.total_tokens || 0, completion.usage?.prompt_tokens || 0, model),
    }

  } catch (error) {
    console.error('Translation error:', error)
    throw new Error(`Translation failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
  }
}

// Get available models for user tier
export function getAvailableModels(userTier: 'free' | 'premium' | 'pay_per_use') {
  const models = Object.values(TRANSLATION_MODELS)
  
  if (userTier === 'free') {
    return models.filter(model => model.tier === 'free')
  }
  
  return models // Premium and pay-per-use users get all models
}

// Calculate translation cost
export function calculateTranslationCost(text: string, modelId: string): number {
  const model = TRANSLATION_MODELS[modelId as keyof typeof TRANSLATION_MODELS]
  if (!model || !(model as any).costPerToken) {
    return 0
  }

  // Rough estimation: 1 token ≈ 4 characters
  const estimatedTokens = Math.ceil(text.length / 4) * 2 // x2 for input + output
  return estimatedTokens * (model as any).costPerToken
}
