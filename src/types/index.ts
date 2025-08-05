// Language types
export interface Language {
  code: string
  name: string
  flag: string
}

// Translation model types
export interface TranslationModel {
  id: string
  name: string
  provider: string
  tier: 'free' | 'premium'
  description: string
  costPerToken?: number
  maxTokens: number
  capabilities: string[]
}

// Translation request/response types
export interface TranslationRequest {
  sourceText: string
  sourceLanguage: string
  targetLanguage: string
  modelId: string
  userId?: string
}

export interface TranslationResponse {
  primary: string
  alternatives?: string[]
  literal?: string
  formal?: string
  informal?: string
  context?: string
  grammar?: string
  tone?: string
  confidence: number
  examples?: string[]
  notes?: string
  modelUsed: string
  tokensUsed: number
  cost?: number
  creditsUsed?: number

  // Legacy support for old format
  translation?: string
}

// User and authentication types
export interface User {
  id: string
  email: string
  subscriptionTier: 'free' | 'starter' | 'pro' | 'enterprise'
  subscriptionExpiresAt?: Date
  creditsRemaining: number
  dailyUsageCount: number
  lastUsageReset: Date
  createdAt: Date
}

export interface AuthState {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
}

// Usage tracking types
export interface UsageLog {
  id: string
  userId?: string
  modelUsed: string
  charactersTranslated: number
  costCredits: number
  createdAt: Date
}

// Translation history types
export interface TranslationHistory {
  id: string
  userId?: string
  sourceLanguage: string
  targetLanguage: string
  sourceText: string
  translatedText: string
  modelUsed: string
  confidenceScore: number
  createdAt: Date
  costCredits: number
}

// API response types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

// OpenRouter API types
export interface OpenRouterModel {
  id: string
  name: string
  description: string
  pricing: {
    prompt: string
    completion: string
  }
  context_length: number
  architecture: {
    modality: string
    tokenizer: string
    instruct_type?: string
  }
  top_provider: {
    context_length: number
    max_completion_tokens: number
  }
}

export interface OpenRouterResponse {
  id: string
  object: string
  created: number
  model: string
  choices: Array<{
    index: number
    message: {
      role: string
      content: string
    }
    finish_reason: string
  }>
  usage: {
    prompt_tokens: number
    completion_tokens: number
    total_tokens: number
  }
}

// Component prop types
export interface LanguageSelectorProps {
  value: string
  onChange: (value: string) => void
  label: string
  languages: Language[]
}

export interface ModelSelectorProps {
  value: string
  onChange: (value: string) => void
  models: TranslationModel[]
  userTier: 'free' | 'starter' | 'pro' | 'enterprise'
}

export interface TranslationResultsProps {
  result: TranslationResponse | null
  isLoading: boolean
  error: string | null
}
