// Credit calculation utilities for frontend validation
// This prevents API token waste by checking credits before making requests

import { TRANSLATION_MODELS } from './openrouter'

// Estimate tokens from text (rough approximation)
export function estimateTokensFromText(text: string): number {
  // Conservative estimation: 1 token ≈ 3.5 characters (accounting for various languages)
  // This is slightly more conservative than the 4 characters used in backend
  return Math.ceil(text.length / 3.5)
}

// Calculate the prompt tokens based on the actual prompt template
export function calculatePromptTokens(sourceText: string, sourceLanguage: string, targetLanguage: string): number {
  // This is the actual prompt template from openrouter.ts
  const promptTemplate = `You are a professional translator with expertise in ${sourceLanguage} and ${targetLanguage}. Provide a comprehensive translation analysis for the following text.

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

  return estimateTokensFromText(promptTemplate)
}

// Calculate estimated input and output tokens including prompt and detailed response
export function estimateInputOutputTokens(sourceText: string, sourceLanguage: string = 'en', targetLanguage: string = 'es'): {
  inputTokens: number
  outputTokens: number
  totalTokens: number
  breakdown: {
    promptTokens: number
    sourceTextTokens: number
    translationTokens: number
    metadataTokens: number
  }
} {
  // Calculate prompt tokens (includes the full template)
  const promptTokens = calculatePromptTokens(sourceText, sourceLanguage, targetLanguage)

  // Calculate source text tokens
  const sourceTextTokens = estimateTokensFromText(sourceText)

  // Total input tokens = prompt + source text (source text is embedded in prompt)
  const inputTokens = promptTokens

  // Estimate output tokens based on the comprehensive response format
  // The API returns a detailed JSON with multiple fields:
  // - primary translation (1.0-1.5x source length)
  // - 3 alternative translations (3x source length)
  // - literal translation (1.0x source length)
  // - formal translation (1.0x source length)
  // - informal translation (1.0x source length)
  // - context analysis (0.5-2x source length)
  // - grammar notes (0.5-1.5x source length)
  // - tone analysis (0.2x source length)
  // - confidence score (minimal)
  // - usage examples (1x source length)
  // - additional notes (0.5x source length)
  // - JSON structure overhead

  const translationTokens = Math.ceil(sourceTextTokens * 1.3) // Primary translation
  const alternativeTokens = Math.ceil(sourceTextTokens * 3.0) // 3 alternatives
  const literalTokens = Math.ceil(sourceTextTokens * 1.0) // Literal translation
  const formalTokens = Math.ceil(sourceTextTokens * 1.0) // Formal version
  const informalTokens = Math.ceil(sourceTextTokens * 1.0) // Informal version
  const contextTokens = Math.ceil(sourceTextTokens * 1.5) // Context analysis
  const grammarTokens = Math.ceil(sourceTextTokens * 1.0) // Grammar notes
  const toneTokens = Math.ceil(sourceTextTokens * 0.3) // Tone analysis
  const exampleTokens = Math.ceil(sourceTextTokens * 1.0) // Usage examples
  const notesTokens = Math.ceil(sourceTextTokens * 0.5) // Additional notes
  const jsonOverheadTokens = 200 // JSON structure, field names, formatting

  const metadataTokens = alternativeTokens + literalTokens + formalTokens + informalTokens +
                        contextTokens + grammarTokens + toneTokens + exampleTokens +
                        notesTokens + jsonOverheadTokens

  const outputTokens = translationTokens + metadataTokens

  const totalTokens = inputTokens + outputTokens

  return {
    inputTokens,
    outputTokens,
    totalTokens,
    breakdown: {
      promptTokens,
      sourceTextTokens,
      translationTokens,
      metadataTokens
    }
  }
}

// Calculate estimated credits needed for a translation
export function estimateCreditsNeeded(sourceText: string, modelId: string, sourceLanguage: string = 'en', targetLanguage: string = 'es'): {
  estimatedCredits: number
  breakdown: {
    inputTokens: number
    outputTokens: number
    totalTokens: number
    modelType: string
    calculationMethod: string
    promptTokens: number
    translationTokens: number
    metadataTokens: number
  }
} {
  const model = TRANSLATION_MODELS[modelId as keyof typeof TRANSLATION_MODELS]

  if (!model) {
    // Fallback for unknown models - assume premium pricing
    const { inputTokens, outputTokens, totalTokens, breakdown } = estimateInputOutputTokens(sourceText, sourceLanguage, targetLanguage)
    return {
      estimatedCredits: Math.max(15, Math.ceil(totalTokens / 40)), // More conservative fallback
      breakdown: {
        inputTokens,
        outputTokens,
        totalTokens,
        modelType: 'unknown',
        calculationMethod: 'fallback',
        promptTokens: breakdown.promptTokens,
        translationTokens: breakdown.translationTokens,
        metadataTokens: breakdown.metadataTokens
      }
    }
  }

  const { inputTokens, outputTokens, totalTokens, breakdown } = estimateInputOutputTokens(sourceText, sourceLanguage, targetLanguage)
  const creditConfig = model.creditCalculation

  if (!creditConfig) {
    // Fallback for models without credit configuration
    return {
      estimatedCredits: Math.max(2, Math.ceil(totalTokens / 80)), // More conservative
      breakdown: {
        inputTokens,
        outputTokens,
        totalTokens,
        modelType: 'no_config',
        calculationMethod: 'token_fallback',
        promptTokens: breakdown.promptTokens,
        translationTokens: breakdown.translationTokens,
        metadataTokens: breakdown.metadataTokens
      }
    }
  }

  let estimatedCredits: number

  if (creditConfig.type === 'token_based' && 'tokensPerCredit' in creditConfig) {
    // For free models: token-based calculation
    const credits = Math.ceil(totalTokens / creditConfig.tokensPerCredit)
    estimatedCredits = Math.max(creditConfig.minimumCredits, credits)
  } else if (creditConfig.type === 'cost_based' && 'costPerCredit' in creditConfig) {
    // For premium models: cost-based calculation
    const inputCost = (inputTokens / 1000000) * (model.inputCostPer1M || 0)
    const outputCost = (outputTokens / 1000000) * (model.outputCostPer1M || 0)
    const totalApiCost = inputCost + outputCost

    const credits = totalApiCost / creditConfig.costPerCredit
    const roundedCredits = 'roundingMode' in creditConfig && creditConfig.roundingMode === 'up'
      ? Math.ceil(credits)
      : Math.round(credits)

    estimatedCredits = Math.max(creditConfig.minimumCredits, roundedCredits)
  } else {
    estimatedCredits = 1 // Fallback
  }

  // Add a larger safety buffer of 40% to account for:
  // - Estimation errors in prompt complexity
  // - Variations in response length
  // - Model-specific token counting differences
  // - Network overhead and retries
  const bufferedCredits = Math.ceil(estimatedCredits * 1.4)

  return {
    estimatedCredits: bufferedCredits,
    breakdown: {
      inputTokens,
      outputTokens,
      totalTokens,
      modelType: creditConfig.type || 'unknown',
      calculationMethod: creditConfig.type === 'token_based' ? 'token_based' : 'cost_based',
      promptTokens: breakdown.promptTokens,
      translationTokens: breakdown.translationTokens,
      metadataTokens: breakdown.metadataTokens
    }
  }
}

// Check if user has sufficient credits for a translation
export function checkSufficientCredits(
  userCredits: number,
  sourceText: string,
  modelId: string,
  sourceLanguage: string = 'en',
  targetLanguage: string = 'es'
): {
  sufficient: boolean
  required: number
  available: number
  shortfall: number
  breakdown: any
} {
  const { estimatedCredits, breakdown } = estimateCreditsNeeded(sourceText, modelId, sourceLanguage, targetLanguage)
  
  const sufficient = userCredits >= estimatedCredits
  const shortfall = sufficient ? 0 : estimatedCredits - userCredits

  return {
    sufficient,
    required: estimatedCredits,
    available: userCredits,
    shortfall,
    breakdown
  }
}

// Get user-friendly error message for insufficient credits
export function getInsufficientCreditsMessage(
  required: number,
  available: number,
  modelId: string
): string {
  const model = TRANSLATION_MODELS[modelId as keyof typeof TRANSLATION_MODELS]
  const modelName = model?.name || 'Selected model'
  const shortfall = required - available

  return `Insufficient credits for this translation.

Required: ${required} credits
Available: ${available} credits
Shortfall: ${shortfall} credits

${modelName} requires more credits than you currently have. Please upgrade your subscription to continue using premium translation features.`
}

// Get recommended subscription tier based on credit needs
export function getRecommendedTier(creditsNeeded: number): {
  tier: string
  credits: number
  price: string
  description: string
} {
  if (creditsNeeded <= 1000) {
    return {
      tier: 'starter',
      credits: 1000,
      price: '$9.99/month',
      description: 'Perfect for regular translation needs'
    }
  } else if (creditsNeeded <= 25000) {
    return {
      tier: 'pro',
      credits: 25000,
      price: '$19.99/month',
      description: 'Ideal for professional translators'
    }
  } else {
    return {
      tier: 'enterprise',
      credits: 75000,
      price: '$49.99/month',
      description: 'For high-volume translation work'
    }
  }
}
