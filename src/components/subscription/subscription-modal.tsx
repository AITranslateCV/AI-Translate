'use client'

import { useState } from 'react'
import { Modal } from '@/components/ui/modal'
import { useAuth } from '@/hooks/useAuth'

interface SubscriptionModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess?: () => void
  onRequireLogin?: () => void
}

interface PricingPlan {
  id: string
  name: string
  price: number
  period: string
  features: string[]
  popular?: boolean
}

const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'prod_4FOFURSvqN9UBi7NItKt2L', // Actual Creem ID for Starter Plan
    name: 'Starter',
    price: 9.99,
    period: 'month',
    features: [
      '10,000 translation credits',
      'Access to premium AI models',
      'Translation history',
      'Basic support',
      'Credits reset monthly',
    ],
  },
  {
    id: 'prod_2rDcLfqsJGNUVV0RKTFMBI', // Actual Creem ID for Pro Plan
    name: 'Pro',
    price: 19.99,
    period: 'month',
    popular: true,
    features: [
      '25,000 translation credits',
      'All premium AI models',
      'Priority support',
      'Advanced translation options',
      'API access',
      'Credits reset monthly',
    ],
  },
  {
    id: 'prod_1KSsE8GKuH6D1clwu7FOYx', // Actual Creem ID for Enterprise Plan
    name: 'Enterprise',
    price: 49.99,
    period: 'month',
    features: [
      '75,000 translation credits',
      'All premium AI models',
      'Dedicated support',
      'Custom integrations',
      'Team management',
      'Advanced analytics',
      'Credits reset monthly',
    ],
  },
]

export function SubscriptionModal({ isOpen, onClose, onSuccess, onRequireLogin }: SubscriptionModalProps) {
  const { user } = useAuth()
  const [selectedPlan, setSelectedPlan] = useState<string>('prod_2rDcLfqsJGNUVV0RKTFMBI') // Pro Plan
  const [isLoading, setIsLoading] = useState(false)

  const handleSubscribe = async (planId: string) => {
    if (!user) {
      onRequireLogin?.()
      return
    }

    setIsLoading(true)

    try {
      // Create subscription checkout with Creem.io
      const response = await fetch('/api/subscription', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          productId: planId,
          customerEmail: user.email,
          customerName: user.email.split('@')[0], // Use email prefix as name fallback
          userId: user.id,
        }),
      })

      const result = await response.json()

      if (result.success) {
        // Redirect to Creem.io checkout
        window.location.href = result.data.checkoutUrl
      } else {
        throw new Error(result.error || 'Failed to create subscription')
      }
    } catch (error) {
      console.error('Subscription error:', error)
      alert('Failed to start subscription process. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Choose Your Plan" size="lg">
      <div className="space-y-4 sm:space-y-6">
        <div className="text-center">
          <p className="text-sm sm:text-base text-muted-foreground">
            Choose a credit-based plan to access premium AI models. Credits are consumed based on translation complexity and model usage.
          </p>
          <div className="mt-2 text-xs text-muted-foreground bg-muted/50 p-2 sm:p-3 rounded">
            💡 <strong>How credits work:</strong> Simple translations use ~10-50 credits, complex documents use ~100-500 credits per request
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`relative border rounded-lg p-4 sm:p-6 cursor-pointer transition-all ${
                selectedPlan === plan.id
                  ? 'border-primary bg-primary/5 ring-2 ring-primary/20'
                  : 'border-border hover:border-primary/50'
              } ${plan.popular ? 'ring-2 ring-primary/20' : ''}`}
              onClick={() => setSelectedPlan(plan.id)}
            >
              {plan.popular && (
                <div className="absolute -top-2 sm:-top-3 left-1/2 transform -translate-x-1/2 z-10">
                  <span className="bg-primary text-primary-foreground px-2 sm:px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-3 sm:mb-4 pt-2">
                <h3 className="text-base sm:text-lg font-semibold text-foreground">{plan.name}</h3>
                <div className="mt-2">
                  <span className="text-2xl sm:text-3xl font-bold text-foreground">${plan.price}</span>
                  <span className="text-sm sm:text-base text-muted-foreground">/{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start space-x-2 sm:space-x-3">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-xs sm:text-sm text-foreground leading-tight">{feature}</span>
                  </li>
                ))}
              </ul>

              {selectedPlan === plan.id && (
                <div className="absolute top-2 right-2">
                  <div className="w-5 h-5 sm:w-6 sm:h-6 bg-primary rounded-full flex items-center justify-center">
                    <svg className="w-3 h-3 sm:w-4 sm:h-4 text-primary-foreground" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3 pt-4">
          <button
            onClick={() => handleSubscribe(selectedPlan)}
            disabled={isLoading}
            className="w-full bg-primary text-primary-foreground px-4 py-3 sm:py-2 rounded-md hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm sm:text-base font-medium"
          >
            {isLoading ? (
              <div className="flex items-center justify-center space-x-2">
                <svg className="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                <span>Processing...</span>
              </div>
            ) : (
              `Subscribe to ${PRICING_PLANS.find(p => p.id === selectedPlan)?.name}`
            )}
          </button>
          <button
            onClick={onClose}
            className="w-full px-4 py-3 sm:py-2 border border-border rounded-md hover:bg-muted transition-colors text-sm sm:text-base"
          >
            Cancel
          </button>
        </div>

        <div className="text-center text-sm text-muted-foreground">
          <p>Secure payment powered by Creem.io</p>
          <p className="mt-1">Cancel anytime. No hidden fees.</p>
        </div>
      </div>
    </Modal>
  )
}
