import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin, adminOperations } from '@/lib/supabase-admin'
import { ApiResponse } from '@/types'

const CREEM_API_KEY = process.env.CREEM_API_KEY
const CREEM_API_URL = process.env.CREEM_BASE_URL || (
  process.env.NODE_ENV === 'production'
    ? 'https://api.creem.io/v1'
    : 'https://test-api.creem.io/v1'
)

// POST /api/subscription/cancel - Cancel subscription
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId } = body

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

    // Get user from database with detailed error logging
    console.log('🔍 Looking for user with ID:', userId)

    const { data: user, error: userError } = await adminOperations.getUserById(userId)

    if (userError) {
      console.error('❌ Database error when fetching user:', userError)
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: `Database error: ${userError.message}`
      }, { status: 500 })
    }

    if (!user) {
      console.error('❌ User not found in database:', userId)
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'User not found'
      }, { status: 404 })
    }

    console.log('✅ User found:', { id: user.id, email: user.email, subscription_tier: user.subscription_tier })

    // Get user's active subscription with creem_subscription_id (direct and precise query)
    console.log('🔍 Looking for active subscription with creem_subscription_id for user:', userId)

    const { data: subscription, error: subError } = await supabaseAdmin
      .from('subscriptions')
      .select('*')
      .eq('user_id', userId)
      .eq('status', 'active')
      .not('creem_subscription_id', 'is', null) // Only get subscriptions with creem_subscription_id
      .order('created_at', { ascending: false }) // Get most recent first
      .limit(1)
      .single()

    if (subError) {
      console.error('❌ Database error when fetching subscription:', subError)

      // Check if it's a "no rows" error vs actual database error
      if (subError.code === 'PGRST116') {
        console.error('❌ No active subscription with creem_subscription_id found for user:', userId)
        return NextResponse.json<ApiResponse<null>>({
          success: false,
          error: 'No cancelable subscription found. This subscription may have been created outside the payment system.'
        }, { status: 400 })
      }

      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: `Subscription lookup error: ${subError.message}`
      }, { status: 500 })
    }

    if (!subscription) {
      console.error('❌ No active subscription with creem_subscription_id found for user:', userId)
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'No cancelable subscription found. This subscription may have been created outside the payment system.'
      }, { status: 400 })
    }

    console.log('✅ Found cancelable subscription:', {
      id: subscription.id,
      creem_subscription_id: subscription.creem_subscription_id,
      product_id: subscription.product_id,
      status: subscription.status,
      created_at: subscription.created_at
    })

    // Cancel subscription via Creem API
    console.log('🔄 Calling Creem API to cancel subscription:', subscription.creem_subscription_id)
    console.log('🔗 API URL:', `${CREEM_API_URL}/subscriptions/${subscription.creem_subscription_id}/cancel`)

    const response = await fetch(`${CREEM_API_URL}/subscriptions/${subscription.creem_subscription_id}/cancel`, {
      method: 'POST',
      headers: {
        'x-api-key': CREEM_API_KEY,
        'Content-Type': 'application/json',
      },
    })

    console.log('📡 Creem API response status:', response.status)

    if (!response.ok) {
      const errorData = await response.text()
      console.error('❌ Creem API error:', {
        status: response.status,
        statusText: response.statusText,
        body: errorData
      })
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: `Failed to cancel subscription with payment provider: ${response.status} ${response.statusText}`
      }, { status: response.status })
    }

    const subscriptionData = await response.json()

    // Update user's subscription tier to free in our database (keep current credits)
    const { error: updateError } = await supabaseAdmin
      .from('users')
      .update({
        subscription_tier: 'free',
        // Don't reset credits - user keeps their current credits
        updated_at: new Date().toISOString(),
      })
      .eq('id', userId)

    if (updateError) {
      console.error('Failed to update user subscription tier:', updateError)
    }

    // Update subscription status in subscriptions table
    const { error: subUpdateError } = await supabaseAdmin
      .from('subscriptions')
      .update({
        status: 'canceled',
        updated_at: new Date().toISOString(),
      })
      .eq('id', subscription.id)

    if (subUpdateError) {
      console.error('Failed to update subscription status:', subUpdateError)
    }

    return NextResponse.json<ApiResponse<any>>({
      success: true,
      data: subscriptionData,
      message: 'Subscription canceled successfully'
    })

  } catch (error) {
    console.error('Cancel subscription error:', error)
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to cancel subscription'
    }, { status: 500 })
  }
}
