import { NextRequest, NextResponse } from 'next/server'
import { createCheckoutSession, getProductById } from '@/lib/creem'
import { ApiResponse } from '@/types'
import { supabaseAdmin } from '@/lib/supabase-admin'

const CREEM_API_KEY = process.env.CREEM_API_KEY
const CREEM_API_URL = process.env.CREEM_BASE_URL || (
  process.env.NODE_ENV === 'production'
    ? 'https://api.creem.io/v1'
    : 'https://test-api.creem.io/v1'
)

// Helper function to get product details by product ID
const getProductDetails = (productId: string) => {
  switch (productId) {
    case 'prod_4FOFURSvqN9UBi7NItKt2L':
      return { name: 'Starter Plan', price: 9.99, billing_period: 'month' }
    case 'prod_2rDcLfqsJGNUVV0RKTFMBI':
      return { name: 'Pro Plan', price: 19.99, billing_period: 'month' }
    case 'prod_1KSsE8GKuH6D1clwu7FOYx':
      return { name: 'Enterprise Plan', price: 49.99, billing_period: 'month' }
    default:
      return { name: 'Unknown Plan', price: 0, billing_period: 'month' }
  }
}

// Create subscription checkout
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { productId, customerEmail, customerName, userId } = body

    if (!productId || !customerEmail) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Missing required fields: productId, customerEmail'
      }, { status: 400 })
    }

    // Validate product exists
    const product = getProductById(productId)
    if (!product) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Invalid product ID'
      }, { status: 400 })
    }

    // Get base URL for redirects
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3001'

    // Create checkout session using Creem SDK
    const subscription = await createCheckoutSession({
      productId,
      successUrl: `${baseUrl}/subscription/success`,
      requestId: userId || customerEmail, // Use userId or email as request ID
      metadata: {
        email: customerEmail,
        name: customerName,
        userId: userId,
        productId: productId,
      },
    })

    return NextResponse.json<ApiResponse<{ checkoutUrl: string; subscriptionId: string }>>({
      success: true,
      data: {
        checkoutUrl: subscription.checkoutUrl,
        subscriptionId: subscription.sessionId,
      },
      message: 'Subscription checkout created successfully'
    })

  } catch (error) {
    console.error('Subscription creation error:', error)
    
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to create subscription'
    }, { status: 500 })
  }
}

// Get user subscription
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')

    if (!userId) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'User ID is required'
      }, { status: 400 })
    }

    if (!CREEM_API_KEY) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Creem API key not configured'
      }, { status: 500 })
    }

    // Get user from database
    const { data: user, error: userError } = await supabaseAdmin
      .from('users')
      .select('*')
      .eq('id', userId)
      .single()

    if (userError || !user) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'User not found'
      }, { status: 404 })
    }

    // Check for subscription in our database first
    const { data: subscription, error: subError } = await supabaseAdmin
      .from('subscriptions')
      .select('*')
      .eq('user_id', userId)
      .eq('status', 'active')
      .single()

    // If user has subscription in our database, return that info
    if (subscription && !subError) {
      const productDetails = getProductDetails(subscription.product_id)

      return NextResponse.json<ApiResponse<any>>({
        success: true,
        data: {
          id: subscription.id,
          status: subscription.status,
          product: {
            id: subscription.product_id,
            name: productDetails.name,
            price: productDetails.price,
            billing_period: productDetails.billing_period
          },
          current_period_end_date: subscription.current_period_end,
          next_transaction_date: subscription.current_period_end,
          canceled_at: null
        },
        message: 'Subscription retrieved from database'
      })
    }

    // If no subscription in database but user has paid tier, create missing subscription
    if (user.subscription_tier !== 'free') {
      const getProductIdForTier = (tier: string) => {
        switch (tier) {
          case 'starter': return 'prod_4FOFURSvqN9UBi7NItKt2L'
          case 'pro': return 'prod_2rDcLfqsJGNUVV0RKTFMBI'
          case 'enterprise': return 'prod_1KSsE8GKuH6D1clwu7FOYx'
          default: return null
        }
      }

      const productId = getProductIdForTier(user.subscription_tier)
      if (productId) {
        // Create missing subscription record
        const { error: createError } = await supabaseAdmin
          .from('subscriptions')
          .insert({
            user_id: userId,
            product_id: productId,
            status: 'active',
            current_period_start: new Date().toISOString(),
            current_period_end: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
          })

        if (!createError) {
          const productDetails = getProductDetails(productId)
          return NextResponse.json<ApiResponse<any>>({
            success: true,
            data: {
              id: 'generated',
              status: 'active',
              product: {
                id: productId,
                name: productDetails.name,
                price: productDetails.price,
                billing_period: productDetails.billing_period
              },
              current_period_end_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
              next_transaction_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
              canceled_at: null
            },
            message: 'Missing subscription record created'
          })
        }
      }
    }

    // Return free tier info for truly free users
    return NextResponse.json<ApiResponse<any>>({
      success: true,
      data: {
        id: null,
        status: 'free',
        product: {
          id: 'free',
          name: 'Free Plan',
          price: 0,
          billing_period: 'forever'
        },
        current_period_end_date: null,
        next_transaction_date: null,
        canceled_at: null
      },
      message: 'Free tier subscription'
    })

    // This code is no longer needed as we handle subscriptions from our database above

  } catch (error) {
    console.error('Get subscription error:', error)
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to retrieve subscription'
    }, { status: 500 })
  }
}
