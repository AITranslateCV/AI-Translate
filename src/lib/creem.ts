// Creem.io integration for subscription management
// Documentation: https://docs.creem.io/introduction

import { Creem } from 'creem'

export interface CreemProduct {
  id: string
  name: string
  description: string
  price: number
  currency: string
  interval: 'month' | 'year'
  features: string[]
}

export interface CreemSubscription {
  id: string
  productId: string
  customerId: string
  status: 'active' | 'canceled' | 'past_due' | 'trialing'
  currentPeriodStart: string
  currentPeriodEnd: string
  cancelAtPeriodEnd: boolean
}

export interface CreemCustomer {
  id: string
  email: string
  name?: string
  metadata?: Record<string, any>
}

// Initialize Creem SDK client
// Server index: 0 for production, 1 for test environment
const isTestEnvironment = process.env.CREEM_BASE_URL === 'https://test-api.creem.io/v1' ||
                         process.env.NODE_ENV === 'development'
const creem = new Creem({
  serverIdx: isTestEnvironment ? 1 : 0, // 1 for test, 0 for production
})

// Available subscription products (using actual Creem product IDs)

// For Development
// export const CREEM_PRODUCTS: CreemProduct[] = [
//   {
//     id: 'prod_4FOFURSvqN9UBi7NItKt2L', // Actual Creem ID for Starter Plan
//     name: 'Starter Plan',
//     description: 'Credit-based access to premium AI models',
//     price: 9.99,
//     currency: 'USD',
//     interval: 'month',
//     features: [
//       '10,000 translation credits',
//       'Access to premium AI models',
//       'Translation history',
//       'Basic support',
//       'Credits roll over for 1 month',
//     ],
//   },
//   {
//     id: 'prod_2rDcLfqsJGNUVV0RKTFMBI', // Actual Creem ID for Pro Plan
//     name: 'Pro Plan',
//     description: 'Enhanced credits with advanced features',
//     price: 19.99,
//     currency: 'USD',
//     interval: 'month',
//     features: [
//       '25,000 translation credits',
//       'All premium AI models',
//       'Priority support',
//       'Advanced translation options',
//       'API access',
//       'Credits roll over for 1 month',
//     ],
//   },
//   {
//     id: 'prod_1KSsE8GKuH6D1clwu7FOYx', // Actual Creem ID for Enterprise Plan
//     name: 'Enterprise Plan',
//     description: 'Maximum credits for teams and businesses',
//     price: 49.99,
//     currency: 'USD',
//     interval: 'month',
//     features: [
//       '75,000 translation credits',
//       'All premium AI models',
//       'Dedicated support',
//       'Custom integrations',
//       'Team management',
//       'Advanced analytics',
//       'Credits roll over for 1 month',
//     ],
//   },
// ]

// For Production
export const CREEM_PRODUCTS: CreemProduct[] = [
  {
    id: 'prod_4YEgp8VX5gxkqGdLBjj4jK',  // Actual Creem ID for Starter Plan
    name: 'Starter Plan',
    description: 'Credit-based access to premium AI models',
    price: 9.99,
    currency: 'USD',
    interval: 'month',
    features: [
      'Access to all premium AI models',
      '10,000 translation credits',
      'High-quality translations',
      'Email support',
      'Translation history (30 days)',
      'Credits reset monthly',
      'Credits are non-transferable',
    ],
  },
  {
    id: 'prod_SlHFuA2U0uh9wwcAx6v6Y',// Actual Creem ID for Pro Plan
    name: 'Pro Plan',
    description: 'Enhanced credits with advanced features',
    price: 19.99,
    currency: 'USD',
    interval: 'month',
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
  },
  {
    id: 'prod_E8zwxlQXepmcCIKARO4CD', // Actual Creem ID for Enterprise Plan
    name: 'Enterprise Plan',
    description: 'Maximum credits for teams and businesses',
    price: 49.99,
    currency: 'USD',
    interval: 'month',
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
  },
]

// Creem SDK functions
export async function createCheckoutSession(data: {
  productId: string
  successUrl: string
  requestId: string
  metadata?: Record<string, any>
}): Promise<{ checkoutUrl: string; sessionId: string }> {
  const apiKey = process.env.CREEM_API_KEY

  if (!apiKey) {
    throw new Error('CREEM_API_KEY is not configured')
  }

  try {
    const checkoutSessionResponse = await creem.createCheckout({
      xApiKey: apiKey,
      createCheckoutRequest: {
        productId: data.productId,
        successUrl: data.successUrl,
        requestId: data.requestId,
        metadata: data.metadata || {},
      },
    })

    return {
      checkoutUrl: checkoutSessionResponse.checkoutUrl || '',
      sessionId: checkoutSessionResponse.id || 'unknown',
    }
  } catch (error) {
    console.error('Creem SDK error:', error)
    throw new Error(`Failed to create checkout session: ${error}`)
  }
}

// Get customer portal URL - placeholder implementation
export async function getCustomerPortalUrl(customerId: string): Promise<string> {
  // TODO: Implement customer portal URL retrieval when Creem SDK supports it
  console.log('Customer portal URL requested for:', customerId)
  throw new Error('Customer portal not yet implemented')
}

// Helper functions
export function getProductById(productId: string): CreemProduct | undefined {
  return CREEM_PRODUCTS.find(product => product.id === productId)
}

export function formatPrice(price: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(price)
}

export function getSubscriptionStatus(subscription: CreemSubscription): {
  isActive: boolean
  isExpired: boolean
  daysUntilExpiry: number
} {
  const now = new Date()
  const endDate = new Date(subscription.currentPeriodEnd)
  const daysUntilExpiry = Math.ceil((endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))

  return {
    isActive: subscription.status === 'active',
    isExpired: subscription.status === 'canceled' || endDate < now,
    daysUntilExpiry,
  }
}
