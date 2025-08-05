'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { useModalContext } from '@/hooks/useModalManager'
import { generateMetadata as generateSEOMetadata, seoConfigs } from '@/lib/seo'
import { Breadcrumb, breadcrumbConfigs } from '@/components/seo/breadcrumb'

// 注意：由于这是客户端组件，metadata需要在父级设置
// export const metadata = generateSEOMetadata(seoConfigs.pricing)

interface PricingPlan {
  id: string
  name: string
  price: number
  period: string
  credits: string
  features: string[]
  popular?: boolean
  buttonText: string
}

const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    period: 'forever',
    credits: '100 credits/month',
    features: [
      'Access to Gemma 3 4B model',
      '100 translation credits monthly',
      'Basic translation quality',
      'Community support',
      'No translation history',
      'Credits reset monthly',
    ],
    buttonText: 'Get Started Free',
  },
  {
    id: 'prod_4FOFURSvqN9UBi7NItKt2L', // Actual Creem ID for Starter Plan
    name: 'Starter',
    price: 9.99,
    period: 'month',
    credits: '10,000 credits',
    features: [
      'Access to all premium AI models',
      '10,000 translation credits',
      'High-quality translations',
      'Email support',
      'Translation history (30 days)',
      'Credits reset monthly',
      'Credits are non-transferable',
    ],
    buttonText: 'Start Starter Plan',
  },
  {
    id: 'prod_2rDcLfqsJGNUVV0RKTFMBI', // Actual Creem ID for Pro Plan
    name: 'Pro',
    price: 19.99,
    period: 'month',
    credits: '25,000 credits',
    popular: true,
    features: [
      'All premium AI models',
      '25,000 translation credits',
      'Superior translation quality',
      'Priority email support',
      'Translation history (90 days)',
      'API access',
      'Advanced translation options',
      'Credits reset monthly',
      'Credits are non-transferable',
    ],
    buttonText: 'Start Pro Plan',
  },
  {
    id: 'prod_1KSsE8GKuH6D1clwu7FOYx', // Actual Creem ID for Enterprise Plan
    name: 'Enterprise',
    price: 49.99,
    period: 'month',
    credits: '75,000 credits',
    features: [
      'All premium AI models',
      '75,000 translation credits',
      'Best-in-class translation quality',
      'Dedicated support',
      'Unlimited translation history',
      'Full API access',
      'Custom integrations',
      'Team management',
      'Advanced analytics',
      'Credits reset monthly',
      'Credits are non-transferable',
      'SLA guarantee',
    ],
    buttonText: 'Start Enterprise Plan',
  },
]

interface UserSubscription {
  id: string
  status: string
  product: {
    id: string
    name: string
    price: number
    billing_period: string
  }
  current_period_end_date?: string
  canceled_at?: string
}

export default function PricingPage() {
  const { user, isAuthenticated } = useAuth()
  const { openLoginModal, openSubscriptionModal } = useModalContext()
  const [isLoading, setIsLoading] = useState<string | null>(null)
  const [selectedPlan, setSelectedPlan] = useState<string>('prod_2rDcLfqsJGNUVV0RKTFMBI') // Default to Pro plan
  const [userSubscription, setUserSubscription] = useState<UserSubscription | null>(null)
  const [subscriptionLoading, setSubscriptionLoading] = useState(false)

  // Fetch user subscription information
  useEffect(() => {
    const fetchUserSubscription = async () => {
      if (!user || !isAuthenticated) {
        setUserSubscription(null)
        return
      }

      setSubscriptionLoading(true)
      try {
        const response = await fetch(`/api/subscription?userId=${user.id}`)
        const result = await response.json()

        if (response.ok && result.success) {
          setUserSubscription(result.data)
        } else {
          console.warn('Failed to fetch subscription:', result.error)
          setUserSubscription(null)
        }
      } catch (error) {
        console.error('Error fetching subscription:', error)
        setUserSubscription(null)
      } finally {
        setSubscriptionLoading(false)
      }
    }

    fetchUserSubscription()
  }, [user, isAuthenticated])

  // Get current subscription plan ID
  const getCurrentSubscriptionPlan = () => {
    if (!user || user.subscriptionTier === 'free') return null
    if (userSubscription && userSubscription.status === 'active') {
      return userSubscription.product.id
    }
    return null
  }

  const currentSubscriptionPlan = getCurrentSubscriptionPlan()

  const handlePlanSelect = async (plan: PricingPlan) => {
    setSelectedPlan(plan.id)

    if (plan.id === 'free') {
      if (!isAuthenticated) {
        openLoginModal()
      }
      return
    }

    if (!isAuthenticated) {
      openLoginModal()
      return
    }

    if (user?.subscriptionTier === 'free') {
      openSubscriptionModal()
    }
  }

  return (
    <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Simple, Credit-Based Pricing
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Pay only for what you use with our flexible credit system.
              Credits are consumed based on translation complexity and AI model usage.
            </p>

            {/* Current Subscription Status */}
            {isAuthenticated && user && (
              <div className="mt-8 p-4 bg-muted/50 rounded-lg border max-w-md mx-auto">
                {subscriptionLoading ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                    <span className="text-sm text-muted-foreground">Loading subscription...</span>
                  </div>
                ) : userSubscription ? (
                  <div className="text-center">
                    <h3 className="font-semibold text-foreground mb-2">Current Subscription</h3>
                    <div className="space-y-1">
                      <p className="text-lg font-medium text-primary">{userSubscription.product.name}</p>
                      <p className="text-sm text-muted-foreground">
                        ${userSubscription.product.price}/{userSubscription.product.billing_period}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {user.creditsRemaining.toLocaleString()} credits remaining
                      </p>
                      {userSubscription.current_period_end_date && (
                        <p className="text-xs text-muted-foreground">
                          Next billing: {new Date(userSubscription.current_period_end_date).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  </div>
                ) : user.subscriptionTier === 'free' ? (
                  <div className="text-center">
                    <h3 className="font-semibold text-foreground mb-2">Current Plan</h3>
                    <p className="text-lg font-medium text-primary">Free Plan</p>
                    <p className="text-sm text-muted-foreground">
                      {user.creditsRemaining} credits remaining
                    </p>
                  </div>
                ) : (
                  <div className="text-center">
                    <h3 className="font-semibold text-foreground mb-2">Current Plan</h3>
                    <p className="text-lg font-medium text-primary capitalize">{user.subscriptionTier} Plan</p>
                    <p className="text-sm text-muted-foreground">
                      {user.creditsRemaining.toLocaleString()} credits remaining
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Credit Usage Guide */}
          <div className="mb-12 p-6 bg-muted/50 rounded-lg border">
            <h3 className="text-lg font-semibold text-foreground mb-4">💡 How Credits Work</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="text-center">
                <div className="text-2xl mb-2">📝</div>
                <h4 className="font-medium text-foreground">Simple Text</h4>
                <p className="text-muted-foreground">10-50 credits per translation</p>
                <p className="text-xs text-muted-foreground mt-1">Short sentences, basic vocabulary</p>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-2">📄</div>
                <h4 className="font-medium text-foreground">Documents</h4>
                <p className="text-muted-foreground">100-500 credits per translation</p>
                <p className="text-xs text-muted-foreground mt-1">Longer texts, technical content</p>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-2">🎯</div>
                <h4 className="font-medium text-foreground">Premium Models</h4>
                <p className="text-muted-foreground">2-5x credit multiplier</p>
                <p className="text-xs text-muted-foreground mt-1">GPT-4, Claude, advanced models</p>
              </div>
            </div>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {PRICING_PLANS.map((plan) => {
              const isCurrentPlan = currentSubscriptionPlan === plan.id
              return (
                <div
                  key={plan.id}
                  onClick={() => setSelectedPlan(plan.id)}
                  className={`relative border rounded-lg p-6 transition-all hover:shadow-lg cursor-pointer ${
                    isCurrentPlan
                      ? 'border-green-500 bg-green-50 ring-2 ring-green-200'
                      : selectedPlan === plan.id
                        ? 'border-primary bg-primary/5 ring-2 ring-primary/20'
                        : plan.popular
                          ? 'border-primary bg-primary/5 ring-2 ring-primary/20'
                          : 'border-border bg-card hover:border-primary/50'
                  }`}
                >
                {/* Selection indicator */}
                {selectedPlan === plan.id && (
                  <div className="absolute top-4 right-4">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                )}

                {/* Current Plan Badge */}
                {isCurrentPlan && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
                    <span className="bg-green-600 text-white px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap">
                      ✓ Current Plan
                    </span>
                  </div>
                )}

                {/* Popular Badge (only show if not current plan) */}
                {plan.popular && !isCurrentPlan && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
                    <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-6 pt-2">
                  <h3 className="text-xl font-semibold text-foreground mb-2">{plan.name}</h3>
                  <div className="mb-2">
                    <span className="text-3xl font-bold text-foreground">${plan.price}</span>
                    {plan.price > 0 && <span className="text-muted-foreground">/{plan.period}</span>}
                  </div>
                  <p className="text-sm font-medium text-primary">{plan.credits}</p>
                </div>

                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <svg className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-sm text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handlePlanSelect(plan)}
                  disabled={isLoading === plan.id || isCurrentPlan}
                  className={`w-full py-2 px-4 rounded-md transition-colors font-medium ${
                    isCurrentPlan
                      ? 'bg-green-600 text-white cursor-default'
                      : selectedPlan === plan.id
                        ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                        : plan.popular
                          ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                          : 'border border-border hover:bg-muted'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {isCurrentPlan ? '✓ Active Plan' :
                   isLoading === plan.id ? 'Loading...' :
                   selectedPlan === plan.id ? 'Selected' : plan.buttonText}
                </button>
              </div>
              )
            })}
          </div>

          {/* FAQ Section */}
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-foreground text-center mb-8">Frequently Asked Questions</h2>
            <div className="space-y-6">
              <div className="border border-border rounded-lg p-6">
                <h3 className="font-semibold text-foreground mb-2">How are credits calculated?</h3>
                <p className="text-muted-foreground text-sm">
                  Credits are consumed based on the length and complexity of your text, plus the AI model used. 
                  Simple translations with basic models use fewer credits, while complex documents with premium models use more.
                </p>
              </div>
              <div className="border border-border rounded-lg p-6">
                <h3 className="font-semibold text-foreground mb-2">Do unused credits expire?</h3>
                <p className="text-muted-foreground text-sm">
                  Yes, all credits reset monthly regardless of your plan. Credits cannot be transferred between months
                  or carried over to the next billing period. Each month you receive your full credit allocation fresh.
                </p>
              </div>
              <div className="border border-border rounded-lg p-6">
                <h3 className="font-semibold text-foreground mb-2">Do you provide translation history?</h3>
                <p className="text-muted-foreground text-sm">
                  Translation history is available for paid plans only. Starter plan keeps 30 days,
                  Pro plan keeps 90 days, and Enterprise plan has unlimited history. Free users do not have access to translation history.
                </p>
              </div>
              <div className="border border-border rounded-lg p-6">
                <h3 className="font-semibold text-foreground mb-2">Can I transfer credits to another account?</h3>
                <p className="text-muted-foreground text-sm">
                  No, credits are non-transferable and tied to your specific account. They cannot be shared,
                  transferred, or refunded once purchased.
                </p>
              </div>
              <div className="border border-border rounded-lg p-6">
                <h3 className="font-semibold text-foreground mb-2">Can I upgrade or downgrade anytime?</h3>
                <p className="text-muted-foreground text-sm">
                  Yes! You can change your plan at any time. <strong>Both upgrades and downgrades take effect immediately.</strong>
                  When you change plans, your credits will be reset to the new plan's monthly allocation,
                  and you'll be charged (or refunded) the prorated amount for the billing period.
                </p>
              </div>
              <div className="border border-border rounded-lg p-6">
                <h3 className="font-semibold text-foreground mb-2">How do credits work when I change plans?</h3>
                <p className="text-muted-foreground text-sm">
                  When you upgrade or downgrade your subscription, <strong>your credits are immediately reset to the new plan's allocation</strong>.
                  For example, if you have 5,000 credits remaining on a Starter plan and upgrade to Pro,
                  you'll immediately receive the full 25,000 Pro credits. The same applies when downgrading -
                  your credits will be reset to the lower plan's allocation.
                </p>
              </div>
              <div className="border border-border rounded-lg p-6">
                <h3 className="font-semibold text-foreground mb-2">What happens when I cancel my subscription?</h3>
                <p className="text-muted-foreground text-sm">
                  When you cancel your subscription, you'll retain access to your paid plan features until the end of your current billing period.
                  After cancellation: <strong>Your remaining credits will be preserved</strong>, but you'll lose access to premium AI models (GPT-4, Claude, etc.)
                  and translation history. You can only use free AI models (like Gemma 3 4B) with your remaining credits.
                  You can reactivate your subscription at any time to regain full access.
                </p>
              </div>
              <div className="border border-border rounded-lg p-6">
                <h3 className="font-semibold text-foreground mb-2">What payment methods do you accept?</h3>
                <p className="text-muted-foreground text-sm">
                  We accept Credit Cards, Apple Pay, Google Pay, Bancontact, Blik, Cartes Bancaires, EPS,
                  IDEAL, Link, and MobilePay. Available payment methods may vary based on your location and device.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
  )
}
