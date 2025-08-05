'use client'

import { useState, useEffect, useRef } from 'react'
import { LanguageSelector } from './language-selector'
import { ModelSelector } from './model-selector'
import { TranslationInput } from './translation-input'
import { EnhancedTranslationResults } from './enhanced-translation-results'
import { LANGUAGES } from '@/lib/languages'
import { TranslationResponse, TranslationModel } from '@/types'
import { useAuth } from '@/hooks/useAuth'
import { useModalContext } from '@/hooks/useModalManager'
import { checkSufficientCredits, getInsufficientCreditsMessage, getRecommendedTier } from '@/lib/credit-calculator'
import { InsufficientCreditsError } from './insufficient-credits-error'

// Available models for client-side display
const AVAILABLE_MODELS: TranslationModel[] = [
  // Free tier model
  {
    id: 'google/gemma-3-4b-it',
    name: 'Gemma 3 4B',
    provider: 'Google',
    tier: 'free',
    description: 'Free multimodal model with vision-language support and 140+ languages',
    costPerToken: 0.00003, // Average of input/output costs
    maxTokens: 131072,
    capabilities: ['text-translation', 'context-aware', 'multimodal', 'multilingual'],
  },

  // Premium tier models
  {
    id: 'google/gemini-2.5-flash-lite-preview-06-17',
    name: 'Gemini 2.5 Flash Lite',
    provider: 'Google',
    tier: 'premium',
    description: 'Ultra-low latency reasoning model optimized for speed and efficiency',
    costPerToken: 0.00025, // Average of input/output costs
    maxTokens: 1048576,
    capabilities: ['text-translation', 'context-aware', 'fast-reasoning', 'low-latency'],
  },
  {
    id: 'google/gemini-2.5-flash',
    name: 'Gemini 2.5 Flash',
    provider: 'Google',
    tier: 'premium',
    description: 'Advanced reasoning model for coding, mathematics, and scientific tasks',
    costPerToken: 0.00140, // Average of input/output costs
    maxTokens: 1048576,
    capabilities: ['text-translation', 'context-aware', 'advanced-reasoning', 'multimodal', 'technical-translation'],
  },
  {
    id: 'anthropic/claude-sonnet-4',
    name: 'Claude Sonnet 4',
    provider: 'Anthropic',
    tier: 'premium',
    description: 'State-of-the-art coding and reasoning with enhanced precision',
    costPerToken: 0.00900, // Average of input/output costs
    maxTokens: 200000,
    capabilities: ['text-translation', 'context-aware', 'advanced-reasoning', 'coding', 'technical-translation'],
  },
  {
    id: 'openai/gpt-4.1',
    name: 'GPT-4.1',
    provider: 'OpenAI',
    tier: 'premium',
    description: 'Flagship model for advanced instruction following and software engineering',
    costPerToken: 0.00500, // Average of input/output costs
    maxTokens: 1047576,
    capabilities: ['text-translation', 'context-aware', 'advanced-reasoning', 'coding', 'long-context'],
  },
  {
    id: 'x-ai/grok-4',
    name: 'Grok 4',
    provider: 'xAI',
    tier: 'premium',
    description: 'Latest reasoning model with parallel tool calling and structured outputs',
    costPerToken: 0.00900, // Average of input/output costs
    maxTokens: 256000,
    capabilities: ['text-translation', 'context-aware', 'advanced-reasoning', 'tool-calling', 'multimodal'],
  },
]

export function TranslationInterface() {
  const { user, refreshUser } = useAuth()
  const { openLoginModal } = useModalContext()
  const [sourceLanguage, setSourceLanguage] = useState('en')
  const [targetLanguage, setTargetLanguage] = useState('es')
  const [selectedModel, setSelectedModel] = useState('google/gemma-3-4b-it')
  const [sourceText, setSourceText] = useState('')
  const [isTranslating, setIsTranslating] = useState(false)
  const [translationResult, setTranslationResult] = useState<TranslationResponse | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [showModelSelector, setShowModelSelector] = useState(false)
  const [creditError, setCreditError] = useState<{
    required: number
    available: number
    modelName: string
    recommendation: any
  } | null>(null)
  const modelSelectorRef = useRef<HTMLDivElement>(null)
  const modelToggleButtonRef = useRef<HTMLButtonElement>(null)

  // Get user tier from auth context, default to 'free' for unauthenticated users
  const userTier = user?.subscriptionTier || 'free'
  const isAuthenticated = !!user

  // Close model selector when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node
      const isClickInsideSelector = modelSelectorRef.current && modelSelectorRef.current.contains(target)
      const isClickOnButton = modelToggleButtonRef.current && modelToggleButtonRef.current.contains(target)

      if (!isClickInsideSelector && !isClickOnButton) {
        setShowModelSelector(false)
      }
    }

    if (showModelSelector) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showModelSelector])

  const handleModelChange = (modelId: string) => {
    setSelectedModel(modelId)
    setShowModelSelector(false) // Auto-collapse after selection
  }

  const handleTranslate = async () => {
    if (!sourceText.trim()) {
      setError('Please enter text to translate')
      return
    }

    // Check if user is authenticated for premium models
    const selectedModelInfo = AVAILABLE_MODELS.find(m => m.id === selectedModel)
    if (!isAuthenticated && selectedModelInfo?.tier === 'premium') {
      // For premium models, require login
      openLoginModal()
      return
    }

    // Pre-check credits to prevent API token waste
    if (isAuthenticated && user) {
      const creditCheck = checkSufficientCredits(
        user.creditsRemaining,
        sourceText.trim(),
        selectedModel,
        sourceLanguage,
        targetLanguage
      )

      if (!creditCheck.sufficient) {
        const recommendation = getRecommendedTier(creditCheck.required)
        const modelName = selectedModelInfo?.name || 'Selected model'

        setCreditError({
          required: creditCheck.required,
          available: creditCheck.available,
          modelName,
          recommendation
        })

        setError(null) // Clear regular error
        return
      }
    }

    setIsTranslating(true)
    setError(null)
    setCreditError(null) // Clear credit error
    setTranslationResult(null)

    try {
      const response = await fetch('/api/translate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sourceText: sourceText.trim(),
          sourceLanguage,
          targetLanguage,
          modelId: selectedModel,
          userId: user?.id,
        }),
      })

      if (!response.ok) {
        // Handle specific error cases
        if (response.status === 401) {
          // Unauthorized - prompt for login
          openLoginModal()
          return
        }
        throw new Error(`Translation failed: ${response.statusText}`)
      }

      const result = await response.json()

      if (result.success) {
        setTranslationResult(result.data)
        // Refresh user data to update credits after translation
        if (refreshUser) {
          refreshUser()
        }
      } else {
        // Handle specific error messages
        if (result.error?.includes('Unauthorized') || result.error?.includes('authentication')) {
          openLoginModal()
          return
        }
        throw new Error(result.error || 'Translation failed')
      }
    } catch (err) {
      // Only show error if we didn't redirect to login
      const errorMessage = err instanceof Error ? err.message : 'Translation failed'
      if (!errorMessage.includes('Unauthorized')) {
        setError(errorMessage)
      }
    } finally {
      setIsTranslating(false)
    }
  }

  const handleSwapLanguages = () => {
    setSourceLanguage(targetLanguage)
    setTargetLanguage(sourceLanguage)
    // Clear results when swapping
    setTranslationResult(null)
    setError(null)
  }

  // Show all models but control access in ModelSelector
  const availableModels = AVAILABLE_MODELS

  const selectedModelInfo = availableModels.find(m => m.id === selectedModel)

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Main Translation Card */}
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        {/* Language Selection Header */}
        <div className="flex items-center justify-between p-4 border-b border-border bg-muted/30">
          <div className="flex items-center gap-3 flex-1">
            <div className="flex-1">
              <LanguageSelector
                value={sourceLanguage}
                onChange={setSourceLanguage}
                label=""
                languages={LANGUAGES}
              />
            </div>

            <button
              onClick={handleSwapLanguages}
              className="flex items-center justify-center w-8 h-8 rounded-full border border-border hover:bg-muted transition-colors"
              aria-label="Swap languages"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
            </button>

            <div className="flex-1">
              <LanguageSelector
                value={targetLanguage}
                onChange={setTargetLanguage}
                label=""
                languages={LANGUAGES}
              />
            </div>
          </div>

          {/* Credits Display */}
          {user && (
            <div className="ml-4 flex items-center gap-2 px-3 py-1.5 text-sm text-muted-foreground bg-muted/30 rounded-md">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
              </svg>
              <span className="font-medium">{user.creditsRemaining?.toLocaleString() || 0}</span>
              <span className="hidden sm:inline">credits</span>
            </div>
          )}

          {/* Model Selection Toggle */}
          <button
            ref={modelToggleButtonRef}
            onClick={(e) => {
              e.stopPropagation()
              setShowModelSelector(!showModelSelector)
            }}
            className="ml-4 flex items-center gap-2 px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-md transition-colors"
          >
            <div className={`w-2 h-2 rounded-full ${selectedModelInfo?.tier === 'free' ? 'bg-green-500' : 'bg-purple-500'}`}></div>
            <span className="hidden sm:inline">{selectedModelInfo?.name || 'Select Model'}</span>
            <span className="sm:hidden">AI</span>
            <svg className={`w-4 h-4 transition-transform ${showModelSelector ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>

        {/* Model Selection (Collapsible) */}
        {showModelSelector && (
          <div ref={modelSelectorRef} className="p-4 border-b border-border bg-muted/10">
            <ModelSelector
              value={selectedModel}
              onChange={handleModelChange}
              models={availableModels}
              userTier={userTier}
            />
          </div>
        )}

        {/* Translation Input Area */}
        <div className="p-6">
          <TranslationInput
            value={sourceText}
            onChange={setSourceText}
            onTranslate={handleTranslate}
            isTranslating={isTranslating}
            placeholder="Enter text to translate..."
            isAuthenticated={isAuthenticated}
            selectedModelTier={AVAILABLE_MODELS.find(m => m.id === selectedModel)?.tier || 'free'}
          />
        </div>
      </div>

      {/* Credit Error Display */}
      {creditError && (
        <div className="mt-6">
          <InsufficientCreditsError
            required={creditError.required}
            available={creditError.available}
            modelName={creditError.modelName}
            recommendation={creditError.recommendation}
          />
        </div>
      )}

      {/* Translation Results */}
      {(translationResult || isTranslating || error) && (
        <div className="mt-6">
          <EnhancedTranslationResults
            result={translationResult}
            isLoading={isTranslating}
            error={error}
          />
        </div>
      )}
    </div>
  )
}
