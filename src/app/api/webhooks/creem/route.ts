import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'

// Webhook Response Interface based on official Creem template
interface WebhookResponse {
  id: string
  eventType: string
  object: {
    request_id?: string
    object: string
    id: string
    customer: {
      id: string
    }
    product: {
      id: string
      billing_type: string
    }
    status: string
    metadata?: any
  }
}

// Creem.io webhook handler
export async function POST(request: NextRequest) {
  try {
    const webhook = (await request.json()) as WebhookResponse

    console.log('Creem webhook received:', webhook.eventType)

    // Determine payment type based on billing_type
    const isSubscription = webhook.object.product.billing_type === 'recurring'

    if (!isSubscription) {
      // One-Time Payment Flow
      if (webhook.eventType === 'checkout.completed') {
        const userId = webhook.object.request_id
        const productId = webhook.object.product.id
        const providerCustomerId = webhook.object.customer.id

        // Handle one-time purchase
        await handleOneTimePurchase({
          id: webhook.object.id,
          userId: userId || '',
          productId,
          providerCustomerId,
        })
      }
    } else {
      // Subscription Flow
      if (webhook.eventType === 'subscription.paid') {
        const userId = webhook.object.metadata?.userId || webhook.object.request_id
        const productId = webhook.object.product.id
        const providerCustomerId = webhook.object.customer.id

        await handleSubscriptionPaid({
          id: webhook.object.id,
          userId: userId || '',
          productId,
          providerCustomerId,
          status: 'active',
        })
      }

      if (webhook.eventType === 'subscription.canceled') {
        await handleSubscriptionCanceled({
          id: webhook.object.id,
          status: 'canceled',
        })
      }

      if (webhook.eventType === 'subscription.expired') {
        await handleSubscriptionExpired({
          id: webhook.object.id,
          status: 'expired',
        })
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Webhook received successfully'
    })

  } catch (error) {
    console.error('Webhook processing error:', error)
    return NextResponse.json(
      { error: 'Webhook processing failed' },
      { status: 500 }
    )
  }
}

// Handle one-time purchase
async function handleOneTimePurchase(data: {
  id: string
  userId: string
  productId: string
  providerCustomerId: string
}) {
  try {
    console.log('Processing one-time purchase:', data)

    // For now, treat one-time purchases as premium upgrades
    const { error: updateError } = await supabaseAdmin
      .from('users')
      .update({
        subscription_tier: 'premium',
        credits_remaining: getCreditsForTier(data.productId),
        updated_at: new Date().toISOString(),
      })
      .eq('id', data.userId)

    if (updateError) {
      console.error('Failed to update user for one-time purchase:', updateError)
      return
    }

    console.log('One-time purchase processed successfully for user:', data.userId)
  } catch (error) {
    console.error('Error handling one-time purchase:', error)
  }
}

// Handle subscription paid (new or renewal)
async function handleSubscriptionPaid(data: {
  id: string
  userId: string
  productId: string
  providerCustomerId: string
  status: string
}) {
  try {
    console.log('Processing subscription payment:', data)

    // Determine correct subscription tier based on product ID
    let subscriptionTier = 'free'
    if (data.productId === 'prod_4FOFURSvqN9UBi7NItKt2L') subscriptionTier = 'starter'
    else if (data.productId === 'prod_2rDcLfqsJGNUVV0RKTFMBI') subscriptionTier = 'pro'
    else if (data.productId === 'prod_1KSsE8GKuH6D1clwu7FOYx') subscriptionTier = 'enterprise'

    // Update user subscription status
    const { error: updateError } = await supabaseAdmin
      .from('users')
      .update({
        subscription_tier: subscriptionTier,
        credits_remaining: getCreditsForTier(data.productId),
        updated_at: new Date().toISOString(),
      })
      .eq('id', data.userId)

    if (updateError) {
      console.error('Failed to update user subscription:', updateError)
      return
    }

    console.log('Subscription payment processed successfully for user:', data.userId)
  } catch (error) {
    console.error('Error handling subscription payment:', error)
  }
}

// Handle subscription canceled
async function handleSubscriptionCanceled(data: {
  id: string
  status: string
}) {
  try {
    console.log('Processing subscription cancellation:', data)

    // Find user by subscription ID from subscriptions table
    const { data: subscription } = await supabaseAdmin
      .from('subscriptions')
      .select('user_id')
      .eq('creem_subscription_id', data.id)
      .single()

    if (!subscription) {
      console.error('No subscription found for ID:', data.id)
      return
    }

    // Update subscription status in subscriptions table
    const { error: subError } = await supabaseAdmin
      .from('subscriptions')
      .update({
        status: 'canceled',
        updated_at: new Date().toISOString(),
      })
      .eq('creem_subscription_id', data.id)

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
      console.error('Failed to cancel user subscription:', error)
    } else {
      console.log('Subscription canceled:', data.id)
    }
  } catch (error) {
    console.error('Error handling subscription canceled:', error)
  }
}

// Handle subscription expired
async function handleSubscriptionExpired(data: {
  id: string
  status: string
}) {
  try {
    console.log('Processing subscription expiration:', data)

    // Find user by subscription ID from subscriptions table
    const { data: subscription } = await supabaseAdmin
      .from('subscriptions')
      .select('user_id')
      .eq('creem_subscription_id', data.id)
      .single()

    if (!subscription) {
      console.error('No subscription found for ID:', data.id)
      return
    }

    // Update subscription status in subscriptions table
    const { error: subError } = await supabaseAdmin
      .from('subscriptions')
      .update({
        status: 'expired',
        updated_at: new Date().toISOString(),
      })
      .eq('creem_subscription_id', data.id)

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
      console.error('Failed to expire user subscription:', error)
    } else {
      console.log('Subscription expired:', data.id)
    }
  } catch (error) {
    console.error('Error handling subscription expired:', error)
  }
}

async function handlePaymentSucceeded(payment: any) {
  try {
    // Optionally log successful payments or update credits
    console.log('Payment succeeded for subscription:', payment.subscriptionId)
    
    // Could add credits or extend subscription here
  } catch (error) {
    console.error('Error handling payment succeeded:', error)
  }
}

async function handlePaymentFailed(payment: any) {
  try {
    // Handle failed payment - maybe send notification
    console.log('Payment failed for subscription:', payment.subscriptionId)
    
    // Could implement retry logic or notification system
  } catch (error) {
    console.error('Error handling payment failed:', error)
  }
}

function getSubscriptionTier(productId: string): 'free' | 'premium' | 'pay_per_use' {
  if (productId.includes('starter')) return 'premium'
  if (productId.includes('pro')) return 'premium'
  if (productId.includes('enterprise')) return 'premium'
  return 'free'
}

function getCreditsForTier(productId: string): number {
  // Map actual Creem product IDs to credit amounts
  switch (productId) {
    case 'prod_4FOFURSvqN9UBi7NItKt2L': // Starter Plan
      return 10000
    case 'prod_2rDcLfqsJGNUVV0RKTFMBI': // Pro Plan
      return 25000
    case 'prod_1KSsE8GKuH6D1clwu7FOYx': // Enterprise Plan
      return 75000
    default:
      // Fallback for legacy product IDs or unknown products
      if (productId.includes('starter')) return 10000
      if (productId.includes('pro')) return 25000
      if (productId.includes('enterprise')) return 75000
      return 100 // Free tier gets 100 credits monthly
  }
}
