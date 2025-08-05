'use client'

import { useEffect, useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/hooks/useAuth'

function SubscriptionSuccessContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { refreshUser } = useAuth()
  const [countdown, setCountdown] = useState(5)
  const [isProcessing, setIsProcessing] = useState(true)

  // Get URL parameters
  const requestId = searchParams.get('request_id')
  const checkoutId = searchParams.get('checkout_id')
  const orderId = searchParams.get('order_id')
  const customerId = searchParams.get('customer_id')
  const subscriptionId = searchParams.get('subscription_id')
  const productId = searchParams.get('product_id')

  // Process the subscription success
  useEffect(() => {
    const processSubscription = async () => {
      if (requestId && productId) {
        try {
          console.log('✅ Subscription successful:', {
            requestId,
            productId,
            subscriptionId,
            checkoutId
          })

          // Wait for webhook processing and refresh user data
          await new Promise(resolve => setTimeout(resolve, 3000)) // Wait for webhook

          // Refresh user data to get updated subscription status
          await refreshUser()

          setIsProcessing(false)
        } catch (error) {
          console.error('Error processing subscription:', error)
          setIsProcessing(false)
        }
      } else {
        setIsProcessing(false)
      }
    }

    processSubscription()
  }, [requestId, productId, subscriptionId, checkoutId])

  useEffect(() => {
    if (!isProcessing) {
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer)
            return 0
          }
          return prev - 1
        })
      }, 1000)

      return () => clearInterval(timer)
    }
  }, [isProcessing])

  // Separate effect for navigation
  useEffect(() => {
    if (countdown === 0 && !isProcessing) {
      router.push('/')
    }
  }, [countdown, router, isProcessing])

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="max-w-md w-full mx-4">
        <div className="text-center p-8 border border-border rounded-lg bg-card">
          {/* Success Icon */}
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          {/* Success Message */}
          <h1 className="text-2xl font-bold text-foreground mb-4">
            {isProcessing ? 'Processing Subscription...' : 'Subscription Successful!'}
          </h1>

          <p className="text-muted-foreground mb-6">
            {isProcessing
              ? 'Please wait while we activate your premium features...'
              : 'Thank you for subscribing! Your premium features are now active and you can access all advanced AI translation models.'
            }
          </p>

          {/* Features Unlocked */}
          <div className="bg-muted/50 rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-foreground mb-3">Features Unlocked:</h3>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li className="flex items-center space-x-2">
                <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Access to premium AI models</span>
              </li>
              <li className="flex items-center space-x-2">
                <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Enhanced translation analysis</span>
              </li>
              <li className="flex items-center space-x-2">
                <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Translation history</span>
              </li>
              <li className="flex items-center space-x-2">
                <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Priority support</span>
              </li>
            </ul>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <Link
              href="/"
              className="block w-full bg-primary text-primary-foreground py-2 px-4 rounded-md hover:bg-primary/90 transition-colors text-center"
            >
              Start Translating
            </Link>

            <button
              onClick={refreshUser}
              className="block w-full border border-border py-2 px-4 rounded-md hover:bg-muted transition-colors text-center"
            >
              Refresh Status
            </button>
            
            {!isProcessing && (
              <p className="text-sm text-muted-foreground">
                Redirecting automatically in {countdown} seconds...
              </p>
            )}

            {isProcessing && (
              <div className="flex items-center justify-center space-x-2">
                <svg className="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                <span className="text-sm text-muted-foreground">Processing...</span>
              </div>
            )}
          </div>

          {/* Support */}
          <div className="mt-6 pt-6 border-t border-border">
            <p className="text-xs text-muted-foreground">
              Need help? Contact our{' '}
              <a href={`mailto:${process.env.NEXT_PUBLIC_SUPPORT_EMAIL || 'support@aitranslate.cv'}`} className="text-primary hover:text-primary/80">
                support team
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function SubscriptionSuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2 text-muted-foreground">Loading...</p>
        </div>
      </div>
    }>
      <SubscriptionSuccessContent />
    </Suspense>
  )
}
