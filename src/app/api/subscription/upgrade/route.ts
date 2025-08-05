import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'
import { ApiResponse } from '@/types'

const CREEM_API_KEY = process.env.CREEM_API_KEY
const CREEM_API_URL = process.env.CREEM_BASE_URL || (
  process.env.NODE_ENV === 'production'
    ? 'https://api.creem.io/v1'
    : 'https://test-api.creem.io/v1'
)

// POST /api/subscription/upgrade - Upgrade subscription to a different product
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, productId, updateBehavior = 'proration-charge-immediately' } = body

    if (!userId) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'User ID is required'
      }, { status: 400 })
    }

    if (!productId) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Product ID is required'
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

    if (!user.creem_subscription_id) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'User does not have an active subscription to upgrade'
      }, { status: 400 })
    }

    // Upgrade subscription via Creem API
    const response = await fetch(`${CREEM_API_URL}/subscriptions/${user.creem_subscription_id}/upgrade`, {
      method: 'POST',
      headers: {
        'x-api-key': CREEM_API_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        product_id: productId,
        update_behavior: updateBehavior
      }),
    })

    if (!response.ok) {
      const errorData = await response.text()
      console.error('Creem API error:', errorData)
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Failed to upgrade subscription'
      }, { status: response.status })
    }

    const subscriptionData = await response.json()

    // Update user's subscription tier in our database based on the new product
    let newTier = 'free'
    if (productId === 'prod_4FOFURSvqN9UBi7NItKt2L') newTier = 'starter'
    else if (productId === 'prod_2rDcLfqsJGNUVV0RKTFMBI') newTier = 'pro'
    else if (productId === 'prod_1KSsE8GKuH6D1clwu7FOYx') newTier = 'enterprise'

    const { error: updateError } = await supabaseAdmin
      .from('users')
      .update({
        subscription_tier: newTier,
        updated_at: new Date().toISOString(),
      })
      .eq('id', userId)

    if (updateError) {
      console.error('Failed to update user subscription tier:', updateError)
    }

    return NextResponse.json<ApiResponse<any>>({
      success: true,
      data: subscriptionData,
      message: 'Subscription upgraded successfully'
    })

  } catch (error) {
    console.error('Upgrade subscription error:', error)
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to upgrade subscription'
    }, { status: 500 })
  }
}
