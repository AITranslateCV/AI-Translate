import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'
import { ApiResponse } from '@/types'

// Monthly credit reset API endpoint
export async function POST(request: NextRequest) {
  try {
    // Get request body
    const body = await request.json()
    const { action, userId } = body

    console.log('🔄 Credit reset request:', { action, userId })

    if (action === 'check') {
      // Check which users need credit reset
      const { data: usersNeedingReset, error: checkError } = await supabaseAdmin
        .rpc('check_users_needing_credit_reset')

      if (checkError) {
        console.error('❌ Error checking users needing reset:', checkError)
        return NextResponse.json<ApiResponse<null>>({
          success: false,
          error: `Failed to check users: ${checkError.message}`
        }, { status: 500 })
      }

      console.log(`✅ Found ${usersNeedingReset?.length || 0} users needing credit reset`)

      return NextResponse.json<ApiResponse<any>>({
        success: true,
        data: {
          usersNeedingReset: usersNeedingReset || [],
          count: usersNeedingReset?.length || 0
        },
        message: `Found ${usersNeedingReset?.length || 0} users needing credit reset`
      })

    } else if (action === 'reset-all') {
      // Reset credits for all eligible users
      const { data: resetResults, error: resetError } = await supabaseAdmin
        .rpc('reset_monthly_credits')

      if (resetError) {
        console.error('❌ Error resetting monthly credits:', resetError)
        return NextResponse.json<ApiResponse<null>>({
          success: false,
          error: `Failed to reset credits: ${resetError.message}`
        }, { status: 500 })
      }

      console.log(`✅ Successfully reset credits for ${resetResults?.length || 0} users`)

      return NextResponse.json<ApiResponse<any>>({
        success: true,
        data: {
          resetResults: resetResults || [],
          count: resetResults?.length || 0
        },
        message: `Successfully reset credits for ${resetResults?.length || 0} users`
      })

    } else if (action === 'reset-user' && userId) {
      // Reset credits for a specific user
      const { data: resetResult, error: resetError } = await supabaseAdmin
        .rpc('reset_user_credits', { target_user_id: userId })

      if (resetError) {
        console.error('❌ Error resetting user credits:', resetError)
        return NextResponse.json<ApiResponse<null>>({
          success: false,
          error: `Failed to reset user credits: ${resetError.message}`
        }, { status: 500 })
      }

      console.log(`✅ Successfully reset credits for user: ${userId}`)

      return NextResponse.json<ApiResponse<any>>({
        success: true,
        data: resetResult?.[0] || null,
        message: 'Successfully reset user credits'
      })

    } else {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Invalid action. Use "check", "reset-all", or "reset-user"'
      }, { status: 400 })
    }

  } catch (error) {
    console.error('❌ Credit reset API error:', error)
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: 'Internal server error'
    }, { status: 500 })
  }
}

// Get current credit reset status
export async function GET() {
  try {
    console.log('🔍 Checking credit reset status...')

    // Get users needing reset
    const { data: usersNeedingReset, error: checkError } = await supabaseAdmin
      .rpc('check_users_needing_credit_reset')

    if (checkError) {
      console.error('❌ Error checking users needing reset:', checkError)
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: `Failed to check users: ${checkError.message}`
      }, { status: 500 })
    }

    // Get overall statistics
    const { data: userStats, error: statsError } = await supabaseAdmin
      .from('users')
      .select('subscription_tier, credits_remaining, last_credit_reset')
      .in('subscription_tier', ['starter', 'pro', 'enterprise'])

    if (statsError) {
      console.error('❌ Error getting user stats:', statsError)
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: `Failed to get user stats: ${statsError.message}`
      }, { status: 500 })
    }

    // Calculate statistics
    const stats = {
      totalSubscriptionUsers: userStats?.length || 0,
      usersNeedingReset: usersNeedingReset?.length || 0,
      byTier: {
        starter: userStats?.filter(u => u.subscription_tier === 'starter').length || 0,
        pro: userStats?.filter(u => u.subscription_tier === 'pro').length || 0,
        enterprise: userStats?.filter(u => u.subscription_tier === 'enterprise').length || 0,
      }
    }

    console.log('✅ Credit reset status retrieved:', stats)

    return NextResponse.json<ApiResponse<any>>({
      success: true,
      data: {
        usersNeedingReset: usersNeedingReset || [],
        statistics: stats,
        lastChecked: new Date().toISOString()
      },
      message: 'Credit reset status retrieved successfully'
    })

  } catch (error) {
    console.error('❌ Credit reset status API error:', error)
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: 'Internal server error'
    }, { status: 500 })
  }
}
