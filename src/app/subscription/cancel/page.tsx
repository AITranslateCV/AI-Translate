'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function SubscriptionCancelPage() {
  const router = useRouter()
  const [countdown, setCountdown] = useState(10)

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          router.push('/')
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="max-w-md w-full mx-4">
        <div className="text-center p-8 border border-border rounded-lg bg-card">
          {/* Cancel Icon */}
          <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>

          {/* Cancel Message */}
          <h1 className="text-2xl font-bold text-foreground mb-4">
            Subscription Cancelled
          </h1>
          
          <p className="text-muted-foreground mb-6">
            Your subscription process was cancelled. No charges have been made to your account.
          </p>

          {/* What's Next */}
          <div className="bg-muted/50 rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-foreground mb-3">What's Next?</h3>
            <ul className="text-sm text-muted-foreground space-y-2 text-left">
              <li className="flex items-start space-x-2">
                <span className="text-primary mt-1">•</span>
                <span>You can still use our free translation model</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-primary mt-1">•</span>
                <span>Try our premium features anytime by subscribing</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-primary mt-1">•</span>
                <span>No account or payment information was saved</span>
              </li>
            </ul>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <Link
              href="/"
              className="block w-full bg-primary text-primary-foreground py-2 px-4 rounded-md hover:bg-primary/90 transition-colors text-center"
            >
              Continue with Free Version
            </Link>
            
            <button
              onClick={() => window.history.back()}
              className="block w-full border border-border py-2 px-4 rounded-md hover:bg-muted transition-colors"
            >
              Try Subscribing Again
            </button>
            
            <p className="text-sm text-muted-foreground">
              Redirecting automatically in {countdown} seconds...
            </p>
          </div>

          {/* Support */}
          <div className="mt-6 pt-6 border-t border-border">
            <p className="text-xs text-muted-foreground">
              Questions about our plans?{' '}
              <a href={`mailto:${process.env.NEXT_PUBLIC_SUPPORT_EMAIL || 'support@aitranslate.cv'}`} className="text-primary hover:text-primary/80">
                Contact support
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
