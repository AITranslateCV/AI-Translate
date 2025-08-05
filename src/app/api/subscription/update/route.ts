import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'
import { ApiResponse } from '@/types'

const CREEM_API_KEY = process.env.CREEM_API_KEY
const CREEM_API_URL = process.env.CREEM_BASE_URL || (
  process.env.NODE_ENV === 'production'
    ? 'https://api.creem.io/v1'
    : 'https://test-api.creem.io/v1'
)

// POST /api/subscription/update - Update subscription
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, items, updateBehavior = 'proration-charge' } = body

    if (!userId) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'User ID is required'
      }, { status: 400 })
    }

    if (!items || !Array.isArray(items)) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Items array is required'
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
        error: 'User does not have an active subscription'
      }, { status: 400 })
    }

    // Update subscription via Creem API
    const response = await fetch(`${CREEM_API_URL}/subscriptions/${user.creem_subscription_id}`, {
      method: 'POST',
      headers: {
        'x-api-key': CREEM_API_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        items,
        update_behavior: updateBehavior
      }),
    })

    if (!response.ok) {
      const errorData = await response.text()
      console.error('Creem API error:', errorData)
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Failed to update subscription'
      }, { status: response.status })
    }

    const subscriptionData = await response.json()

    return NextResponse.json<ApiResponse<any>>({
      success: true,
      data: subscriptionData,
      message: 'Subscription updated successfully'
    })

  } catch (error) {
    console.error('Update subscription error:', error)
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to update subscription'
    }, { status: 500 })
  }
}
