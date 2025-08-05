'use client'

import { ModelSelectorProps } from '@/types'
import { useAuth } from '@/hooks/useAuth'
import { useModalContext } from '@/hooks/useModalManager'

// Get credit range display for a model based on business configuration
function getModelCreditRange(model: any): string {
  // Updated business config constants (should match backend)
  const BUSINESS_COST_PER_CREDIT = 0.001854 // $49.99/75000 * 2.78 markup (178% increase)

  if (model.tier === 'free') {
    // Free model: token-based calculation (1 credit per 80 tokens, min 2)
    return '~2-25 credits'
  }

  // Premium models: cost-based calculation with higher minimums
  // Estimate for typical translation (100-500 tokens, 70% input, 30% output)
  const avgInputTokens = 350
  const avgOutputTokens = 150

  const avgInputCost = (avgInputTokens / 1000000) * (model.inputCostPer1M || 0)
  const avgOutputCost = (avgOutputTokens / 1000000) * (model.outputCostPer1M || 0)
  const avgApiCost = avgInputCost + avgOutputCost

  const calculatedCredits = Math.ceil(avgApiCost / BUSINESS_COST_PER_CREDIT)

  // Apply model-specific minimums and show realistic ranges
  let minCredits, maxCredits

  if (model.id?.includes('flash-lite')) {
    minCredits = Math.max(5, calculatedCredits)
    maxCredits = Math.ceil(minCredits * 3)
  } else if (model.id?.includes('flash')) {
    minCredits = Math.max(15, calculatedCredits)
    maxCredits = Math.ceil(minCredits * 4)
  } else if (model.id?.includes('gpt-4.1')) {
    minCredits = Math.max(30, calculatedCredits)
    maxCredits = Math.ceil(minCredits * 5)
  } else {
    // Claude Sonnet 4, Grok 4 - premium models
    minCredits = Math.max(50, calculatedCredits)
    maxCredits = Math.ceil(minCredits * 6)
  }

  return `~${minCredits}-${maxCredits} credits`
}

export function ModelSelector({ value, onChange, models, userTier }: ModelSelectorProps) {
  const { user, isAuthenticated } = useAuth()

  // Use real-time user tier from auth context instead of prop
  const actualUserTier = user?.subscriptionTier || 'free'

  // Safely get modal context with fallback
  let openLoginModal: (() => void) | undefined
  let openSubscriptionModal: (() => void) | undefined
  try {
    const modalContext = useModalContext()
    openLoginModal = modalContext.openLoginModal
    openSubscriptionModal = modalContext.openSubscriptionModal
  } catch (error) {
    // Fallback if modal context is not available
    openLoginModal = () => console.warn('Modal context not available')
    openSubscriptionModal = () => console.warn('Modal context not available')
  }

  const selectedModel = models.find(model => model.id === value)
  const freeModels = models.filter(model => model.tier === 'free')
  const premiumModels = models.filter(model => model.tier === 'premium')

  const handleModelSelect = (modelId: string) => {
    const model = models.find(m => m.id === modelId)
    if (!model) return

    // If it's a free model, allow selection
    if (model.tier === 'free') {
      onChange(modelId)
      return
    }

    // If it's a premium model, check authentication and subscription
    if (model.tier === 'premium') {
      if (!isAuthenticated) {
        openLoginModal()
        return
      }

      if (actualUserTier === 'free') {
        openSubscriptionModal()
        return
      }

      // User is authenticated and has premium access
      onChange(modelId)
    }
  }

  const getProviderIcon = (provider: string) => {
    const icons: Record<string, string> = {
      'Google': '🔍',
      'OpenAI': '🤖',
      'Anthropic': '🧠',
      'Meta': '📘',
      'Microsoft': '🪟',
    }
    return icons[provider] || '🔧'
  }

  return (
    <div className="w-full">
      <div className="space-y-4">
        {/* Current Selection Display */}
        <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
          <div className="flex items-center space-x-3">
            <span className="text-lg">{getProviderIcon(selectedModel?.provider || '')}</span>
            <div>
              <div className="font-medium text-sm">{selectedModel?.name}</div>
              <div className="text-xs text-muted-foreground">{selectedModel?.description}</div>
            </div>
          </div>
          <div className={`w-2 h-2 rounded-full ${selectedModel?.tier === 'free' ? 'bg-green-500' : 'bg-purple-500'}`}></div>
        </div>

        {/* Free Models Section */}
        <div>
          <h4 className="text-sm font-medium text-foreground mb-3 flex items-center">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
            Free Models
          </h4>
          <div className="space-y-2">
            {freeModels.map((model) => (
              <button
                key={model.id}
                onClick={() => handleModelSelect(model.id)}
                className={`w-full text-left p-3 rounded-lg transition-all ${
                  value === model.id
                    ? 'bg-primary/10 border border-primary/20'
                    : 'hover:bg-muted/50 border border-transparent'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">{getProviderIcon(model.provider)}</span>
                    <div>
                      <div className="font-medium text-sm">{model.name}</div>
                      <div className="text-xs text-muted-foreground">{model.description}</div>
                    </div>
                  </div>
                  {value === model.id && (
                    <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Premium Models Section */}
        <div>
          <h4 className="text-sm font-medium text-foreground mb-3 flex items-center">
            <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
            Premium Models
            {actualUserTier === 'free' && (
              <span className="ml-2 text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">
                Upgrade Required
              </span>
            )}
          </h4>
          <div className="space-y-2">
            {premiumModels.map((model) => {
              const isLocked = actualUserTier === 'free'
              return (
                <button
                  key={model.id}
                  onClick={() => handleModelSelect(model.id)}
                  className={`w-full text-left p-3 rounded-lg transition-all relative ${
                    value === model.id
                      ? 'bg-primary/10 border border-primary/20'
                      : isLocked
                        ? 'opacity-60 cursor-not-allowed border border-transparent'
                        : 'hover:bg-muted/50 border border-transparent'
                  }`}
                  disabled={isLocked && value !== model.id}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className="text-lg">{getProviderIcon(model.provider)}</span>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm">{model.name}</span>
                          <span className="text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
                            {getModelCreditRange(model)}
                          </span>
                        </div>
                        <div className="text-xs text-muted-foreground">{model.description}</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {isLocked && value !== model.id && (
                        <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                      )}
                      {value === model.id && (
                        <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Upgrade Prompt */}
        {actualUserTier === 'free' && (
          <div className="p-3 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
            <div className="flex items-center justify-between">
              <button
                onClick={() => {
                  if (!isAuthenticated) {
                    openLoginModal()
                  } else {
                    openSubscriptionModal()
                  }
                }}
                className="text-xs bg-primary text-primary-foreground px-3 py-1 rounded-md hover:bg-primary/90 transition-colors"
              >
                Upgrade
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
