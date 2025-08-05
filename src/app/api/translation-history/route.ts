import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'
import { ApiResponse } from '@/types'

// GET /api/translation-history - Get user's translation history
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')
    const search = searchParams.get('search') || ''

    if (!userId) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'User ID is required'
      }, { status: 400 })
    }

    // Get user to check subscription tier
    const { data: user, error: userError } = await supabaseAdmin
      .from('users')
      .select('subscription_tier')
      .eq('id', userId)
      .single()

    if (userError || !user) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'User not found'
      }, { status: 404 })
    }

    // Free users don't have access to translation history
    if (user.subscription_tier === 'free') {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Translation history is only available for paid plans'
      }, { status: 403 })
    }

    const offset = (page - 1) * limit

    // Build query
    let query = supabaseAdmin
      .from('translations')
      .select('*', { count: 'exact' })
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1)

    // Add search filter if provided
    if (search) {
      query = query.or(`source_text.ilike.%${search}%,translated_text.ilike.%${search}%`)
    }

    const { data: history, error: historyError, count } = await query

    if (historyError) {
      console.error('Translation history query error:', historyError)
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Failed to fetch translation history'
      }, { status: 500 })
    }

    return NextResponse.json<ApiResponse<any>>({
      success: true,
      data: {
        history: history || [],
        pagination: {
          page,
          limit,
          total: count || 0,
          totalPages: Math.ceil((count || 0) / limit)
        }
      },
      message: 'Translation history retrieved successfully'
    })

  } catch (error) {
    console.error('Get translation history error:', error)
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to retrieve translation history'
    }, { status: 500 })
  }
}

// DELETE /api/translation-history - Delete specific translation history item
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')
    const historyId = searchParams.get('historyId')

    if (!userId || !historyId) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'User ID and History ID are required'
      }, { status: 400 })
    }

    // Delete the specific history item
    const { error: deleteError } = await supabaseAdmin
      .from('translations')
      .delete()
      .eq('id', historyId)
      .eq('user_id', userId) // Ensure user can only delete their own history

    if (deleteError) {
      console.error('Delete translation history error:', deleteError)
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Failed to delete translation history'
      }, { status: 500 })
    }

    return NextResponse.json<ApiResponse<null>>({
      success: true,
      data: null,
      message: 'Translation history deleted successfully'
    })

  } catch (error) {
    console.error('Delete translation history error:', error)
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to delete translation history'
    }, { status: 500 })
  }
}
