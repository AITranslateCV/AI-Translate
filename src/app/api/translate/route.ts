import { NextRequest, NextResponse } from 'next/server'
import { translateText } from '@/lib/openrouter'
import { TranslationRequest, ApiResponse, TranslationResponse } from '@/types'
import { supabaseAdmin } from '@/lib/supabase-admin'

// Import the credit calculation function from openrouter
import { calculateCreditsFromModel } from '@/lib/openrouter'

// Calculate credit cost based on model configuration and business rules
function calculateCreditCost(tokensUsed: number, inputTokens: number, modelId: string): number {
  try {
    return calculateCreditsFromModel(tokensUsed, inputTokens, modelId)
  } catch (error) {
    console.error('Error calculating credits:', error)
    // Fallback calculation
    return Math.max(1, Math.ceil(tokensUsed / 100))
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate request body
    const { sourceText, sourceLanguage, targetLanguage, modelId, userId } = body as TranslationRequest

    // Check if userId is provided
    if (!userId) {
      return NextResponse.json({
        success: false,
        error: 'User ID required'
      }, { status: 401 })
    }

    // Get user data from database
    const { data: user, error: userError } = await supabaseAdmin
      .from('users')
      .select('*')
      .eq('id', userId)
      .single()

    if (userError || !user) {
      return NextResponse.json({
        success: false,
        error: 'User not found'
      }, { status: 404 })
    }
    
    if (!sourceText || !sourceLanguage || !targetLanguage || !modelId) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Missing required fields: sourceText, sourceLanguage, targetLanguage, modelId'
      }, { status: 400 })
    }

    // Validate text length
    if (sourceText.length > 5000) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Text exceeds maximum length of 5000 characters'
      }, { status: 400 })
    }

    // Check model access permissions
    const isPremiumModel = !modelId.includes('google/gemma-3-4b-it')

    if (isPremiumModel && user.subscription_tier === 'free') {
      return NextResponse.json({
        success: false,
        error: 'Premium model access requires subscription'
      }, { status: 403 })
    }

    // Basic credit check - we'll do precise calculation after getting actual token usage
    const estimatedCreditCost = isPremiumModel ? 50 : 5 // Conservative estimate

    if (user.credits_remaining < estimatedCreditCost) {
      return NextResponse.json({
        success: false,
        error: 'Insufficient credits for this translation'
      }, { status: 402 })
    }

    // Perform translation
    const translationRequest: TranslationRequest = {
      sourceText,
      sourceLanguage,
      targetLanguage,
      modelId,
      userId
    }

    const result = await translateText(translationRequest)

    // Calculate actual credit cost based on token usage and model configuration
    // We need to estimate input tokens since the API doesn't always provide this breakdown
    const estimatedInputTokens = Math.floor((result.tokensUsed || 0) * 0.7) // Assume 70% input, 30% output
    const actualCreditCost = calculateCreditCost(result.tokensUsed || 0, estimatedInputTokens, modelId)

    // Final credit check with actual cost
    if (user.credits_remaining < actualCreditCost) {
      return NextResponse.json({
        success: false,
        error: `Insufficient credits. Required: ${actualCreditCost}, Available: ${user.credits_remaining}`
      }, { status: 402 })
    }

    // Deduct actual credits after successful translation
    const { error: updateError } = await supabaseAdmin
      .from('users')
      .update({
        credits_remaining: user.credits_remaining - actualCreditCost,
        updated_at: new Date().toISOString(),
      })
      .eq('id', userId)

    if (updateError) {
      console.error('Failed to update user credits:', updateError)
      // Don't fail the translation, just log the error
    }

    // Save translation to history (all users, but with different retention policies)
    // First, let's check what columns exist in the table
    const translationData: any = {
      user_id: userId,
      source_text: sourceText,
      translated_text: result.primary || result.translation || '',
      source_language: sourceLanguage,
      target_language: targetLanguage,
      model_used: modelId,
    }

    // Only add optional columns if they exist in the database
    // This prevents errors when columns haven't been migrated yet
    try {
      // Try to add the extended fields
      const extendedData = {
        ...translationData,
        tokens_used: result.tokensUsed || 0,
        cost_credits: actualCreditCost,
        api_cost: result.cost || 0,
      }

      const { error: historyError } = await supabaseAdmin
        .from('translations')
        .insert(extendedData)

      if (historyError) {
        // If extended insert fails, try with basic fields only
        console.warn('Extended translation insert failed, trying basic fields:', historyError)

        const { error: basicHistoryError } = await supabaseAdmin
          .from('translations')
          .insert(translationData)

        if (basicHistoryError) {
          console.error('Failed to save translation history:', basicHistoryError)
        }
      }
    } catch (insertError) {
      console.error('Failed to save translation history:', insertError)
      // Don't fail the translation, just log the error
    }

    // Add credits used to the translation result
    const enhancedResult = {
      ...result,
      creditsUsed: actualCreditCost
    }

    return NextResponse.json({
      success: true,
      data: enhancedResult,
      message: 'Translation completed successfully',
      meta: {
        creditsUsed: actualCreditCost,
        creditsRemaining: user.credits_remaining - actualCreditCost,
        tokensUsed: result.tokensUsed,
        actualCost: result.cost
      }
    })

  } catch (error) {
    console.error('Translation API error:', error)
    
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error'
    }, { status: 500 })
  }
}

export async function GET() {
  return NextResponse.json<ApiResponse<null>>({
    success: false,
    error: 'Method not allowed'
  }, { status: 405 })
}
