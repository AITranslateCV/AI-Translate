import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'

// Creem webhook handler (direct endpoint that Creem expects)
export async function POST(request: NextRequest) {
  try {
    const webhook = await request.json()

    console.log('📨 Creem webhook received at /api/webhook:', webhook.eventType)
    console.log('📊 Webhook data:', JSON.stringify(webhook, null, 2))

    // Handle different webhook events
    if (webhook.eventType === 'subscription.paid') {
      await handleSubscriptionPaid(webhook)
    } else if (webhook.eventType === 'checkout.completed') {
      await handleCheckoutCompleted(webhook)
    } else if (webhook.eventType === 'subscription.canceled') {
      await handleSubscriptionCanceled(webhook)
    } else if (webhook.eventType === 'subscription.expired') {
      await handleSubscriptionExpired(webhook)
    } else {
      console.log('Unhandled webhook event:', webhook.eventType)
    }

    return NextResponse.json({
      success: true,
      message: 'Webhook processed successfully'
    })

  } catch (error) {
    console.error('Webhook processing error:', error)
    return NextResponse.json({
      success: false,
      error: 'Webhook processing failed'
    }, { status: 500 })
  }
}

// Handle subscription paid event
async function handleSubscriptionPaid(webhook: any) {
  try {
    const { object } = webhook
    const requestId = object.request_id || object.metadata?.userId
    const productId = object.product.id
    const subscriptionId = object.id
    const customerId = object.customer?.id

    console.log('Processing subscription payment for:', requestId, 'Product:', productId, 'Subscription:', subscriptionId)

    if (!requestId) {
      console.error('No user ID found in webhook data')
      return
    }

    // Determine correct subscription tier based on product ID
    let subscriptionTier = 'free'
    if (productId === 'prod_4FOFURSvqN9UBi7NItKt2L') subscriptionTier = 'starter'
    else if (productId === 'prod_2rDcLfqsJGNUVV0RKTFMBI') subscriptionTier = 'pro'
    else if (productId === 'prod_1KSsE8GKuH6D1clwu7FOYx') subscriptionTier = 'enterprise'

    // Update user subscription status
    const { error: userError } = await supabaseAdmin
      .from('users')
      .update({
        subscription_tier: subscriptionTier,
        credits_remaining: getCreditsForTier(productId),
        updated_at: new Date().toISOString(),
      })
      .eq('id', requestId)

    if (userError) {
      console.error('Failed to update user subscription:', userError)
      return
    }

    // Create or update subscription record using creem_subscription_id as unique key
    const { error: subError } = await supabaseAdmin
      .from('subscriptions')
      .upsert({
        user_id: requestId,
        product_id: productId,
        creem_subscription_id: subscriptionId,
        creem_customer_id: customerId,
        status: 'active',
        current_period_start: object.current_period_start_date || new Date().toISOString(),
        current_period_end: object.current_period_end_date || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        updated_at: new Date().toISOString(),
      }, {
        onConflict: 'creem_subscription_id'
      })

    if (subError) {
      console.error('Failed to create subscription record:', subError)
    } else {
      console.log('✅ Subscription activated for user:', requestId)
    }
  } catch (error) {
    console.error('Error handling subscription paid:', error)
  }
}

// Handle checkout completed event
async function handleCheckoutCompleted(webhook: any) {
  try {
    const { object } = webhook
    const requestId = object.request_id || object.metadata?.userId
    const productId = object.product.id
    const checkoutId = object.id
    const customerId = object.customer?.id

    console.log('Processing checkout completion for:', requestId, 'Product:', productId, 'Checkout:', checkoutId)

    if (!requestId) {
      console.error('No user ID found in checkout webhook data')
      return
    }

    // Determine correct subscription tier based on product ID
    let subscriptionTier = 'free'
    if (productId === 'prod_4FOFURSvqN9UBi7NItKt2L') subscriptionTier = 'starter'
    else if (productId === 'prod_2rDcLfqsJGNUVV0RKTFMBI') subscriptionTier = 'pro'
    else if (productId === 'prod_1KSsE8GKuH6D1clwu7FOYx') subscriptionTier = 'enterprise'

    // For one-time purchases, upgrade to appropriate tier
    const { error: userError } = await supabaseAdmin
      .from('users')
      .update({
        subscription_tier: subscriptionTier,
        credits_remaining: getCreditsForTier(productId),
        updated_at: new Date().toISOString(),
      })
      .eq('id', requestId)

    if (userError) {
      console.error('Failed to update user for checkout:', userError)
      return
    }

    // Create or update subscription record for checkout completion
    const subscriptionData = object.subscription

    // First try to update existing subscription by creem_subscription_id if it exists
    if (subscriptionData?.id) {
      const { error: updateError } = await supabaseAdmin
        .from('subscriptions')
        .update({
          user_id: requestId,
          product_id: productId,
          creem_checkout_id: checkoutId,
          creem_customer_id: customerId,
          status: 'active',
          current_period_start: subscriptionData.current_period_start_date || new Date().toISOString(),
          current_period_end: subscriptionData.current_period_end_date || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
          updated_at: new Date().toISOString(),
        })
        .eq('creem_subscription_id', subscriptionData.id)

      if (updateError) {
        console.error('Failed to update existing subscription, trying insert:', updateError)
      } else {
        console.log('✅ Updated existing subscription for checkout:', checkoutId)
        return
      }
    }

    // If update failed or no subscription ID, try upsert by checkout ID
    const { error: subError } = await supabaseAdmin
      .from('subscriptions')
      .upsert({
        user_id: requestId,
        product_id: productId,
        creem_checkout_id: checkoutId,
        creem_customer_id: customerId,
        creem_subscription_id: subscriptionData?.id || null,
        status: 'active',
        current_period_start: subscriptionData?.current_period_start_date || new Date().toISOString(),
        current_period_end: subscriptionData?.current_period_end_date || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        updated_at: new Date().toISOString(),
      }, {
        onConflict: 'creem_checkout_id'
      })

    if (subError) {
      console.error('Failed to create checkout subscription record:', subError)
    } else {
      console.log('✅ Checkout processed for user:', requestId)
    }
  } catch (error) {
    console.error('Error handling checkout completed:', error)
  }
}

// Handle subscription canceled
async function handleSubscriptionCanceled(webhook: any) {
  try {
    const { object } = webhook

    // Find user by subscription ID from subscriptions table
    const { data: subscription } = await supabaseAdmin
      .from('subscriptions')
      .select('user_id')
      .eq('creem_subscription_id', object.id)
      .single()

    if (!subscription) {
      console.error('No subscription found for ID:', object.id)
      return
    }

    // Update subscription status in subscriptions table
    const { error: subError } = await supabaseAdmin
      .from('subscriptions')
      .update({
        status: 'canceled',
        updated_at: new Date().toISOString(),
      })
      .eq('creem_subscription_id', object.id)

    if (subError) {
      console.error('Failed to update subscription status:', subError)
    }

    // Update user to free tier (keep current credits)
    const { error } = await supabaseAdmin
      .from('users')
      .update({
        subscription_tier: 'free',
        // Don't reset credits - user keeps their current credits
        updated_at: new Date().toISOString(),
      })
      .eq('id', subscription.user_id)

    if (error) {
      console.error('Failed to cancel subscription:', error)
    } else {
      console.log('✅ Subscription canceled:', object.id)
    }
  } catch (error) {
    console.error('Error handling subscription canceled:', error)
  }
}

// Handle subscription expired
async function handleSubscriptionExpired(webhook: any) {
  try {
    const { object } = webhook

    // Find user by subscription ID from subscriptions table
    const { data: subscription } = await supabaseAdmin
      .from('subscriptions')
      .select('user_id')
      .eq('creem_subscription_id', object.id)
      .single()

    if (!subscription) {
      console.error('No subscription found for ID:', object.id)
      return
    }

    // Update subscription status in subscriptions table
    const { error: subError } = await supabaseAdmin
      .from('subscriptions')
      .update({
        status: 'expired',
        updated_at: new Date().toISOString(),
      })
      .eq('creem_subscription_id', object.id)

    if (subError) {
      console.error('Failed to update subscription status:', subError)
    }

    // Update user to free tier (keep current credits)
    const { error } = await supabaseAdmin
      .from('users')
      .update({
        subscription_tier: 'free',
        // Don't reset credits - user keeps their current credits
        updated_at: new Date().toISOString(),
      })
      .eq('id', subscription.user_id)

    if (error) {
      console.error('Failed to expire subscription:', error)
    } else {
      console.log('✅ Subscription expired:', object.id)
    }
  } catch (error) {
    console.error('Error handling subscription expired:', error)
  }
}

// Map product IDs to credit amounts
function getCreditsForTier(productId: string): number {
  switch (productId) {
    case 'prod_4FOFURSvqN9UBi7NItKt2L': // Starter Plan
      return 10000
    case 'prod_2rDcLfqsJGNUVV0RKTFMBI': // Pro Plan
      return 25000
    case 'prod_1KSsE8GKuH6D1clwu7FOYx': // Enterprise Plan
      return 75000
    default:
      return 100 // Free tier
  }
}

// Handle GET requests for testing
export async function GET() {
  return NextResponse.json({
    message: 'Creem webhook endpoint active',
    timestamp: new Date().toISOString()
  })
}
