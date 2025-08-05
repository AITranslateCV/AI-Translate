'use client'

import { useState } from 'react'
import { Modal } from '@/components/ui/modal'
import { getSupportEmailLink } from '@/lib/config'

interface CancelSubscriptionModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  isLoading?: boolean
  subscriptionPlan?: string
  nextBillingDate?: string
}

export function CancelSubscriptionModal({
  isOpen,
  onClose,
  onConfirm,
  isLoading = false,
  subscriptionPlan = 'subscription',
  nextBillingDate
}: CancelSubscriptionModalProps) {
  const [reason, setReason] = useState('')
  const [feedback, setFeedback] = useState('')

  const reasons = [
    'Too expensive',
    'Not using it enough',
    'Found a better alternative',
    'Technical issues',
    'Temporary cancellation',
    'Other'
  ]

  const handleConfirm = () => {
    onConfirm()
    // Reset form
    setReason('')
    setFeedback('')
  }

  const handleClose = () => {
    onClose()
    // Reset form
    setReason('')
    setFeedback('')
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Cancel Subscription" size="md">
      <div className="space-y-4 sm:space-y-6">
        {/* Header Message */}
        <div className="text-center">
          <div className="w-12 h-12 sm:w-16 sm:h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
            <svg className="w-6 h-6 sm:w-8 sm:h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2">
            We're sorry to see you go! 😔
          </h3>
          <p className="text-sm sm:text-base text-muted-foreground">
            Are you sure you want to cancel your <span className="font-medium text-foreground">{subscriptionPlan}</span>?
          </p>
        </div>

        {/* What happens when you cancel */}
        <div className="bg-muted/50 rounded-lg p-3 sm:p-4">
          <h4 className="text-sm sm:text-base font-medium text-foreground mb-3 flex items-center">
            <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            What happens when you cancel:
          </h4>
          <ul className="text-xs sm:text-sm text-muted-foreground space-y-2">
            <li className="flex items-start space-x-2">
              <span className="text-green-600 mt-1 flex-shrink-0">✓</span>
              <span className="leading-tight">You'll keep access to premium features until {nextBillingDate || 'the end of your billing period'}</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-green-600 mt-1 flex-shrink-0">✓</span>
              <span className="leading-tight">No more charges will be made to your account</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-green-600 mt-1 flex-shrink-0">✓</span>
              <span className="leading-tight"><strong>Your remaining credits will be preserved</strong></span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-red-600 mt-1 flex-shrink-0">✗</span>
              <span className="leading-tight"><strong>You'll lose access to premium AI models</strong> (GPT-4, Claude, etc.)</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-red-600 mt-1 flex-shrink-0">✗</span>
              <span className="leading-tight"><strong>You'll lose access to translation history</strong></span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-orange-600 mt-1 flex-shrink-0">⚠</span>
              <span className="leading-tight">You can only use free AI models (like Gemma 3 4B) with your remaining credits</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-green-600 mt-1 flex-shrink-0">✓</span>
              <span className="leading-tight">You can resubscribe anytime to regain full access</span>
            </li>
          </ul>
        </div>

        {/* Feedback Section */}
        <div className="space-y-3 sm:space-y-4">
          <div>
            <label className="block text-xs sm:text-sm font-medium text-foreground mb-2">
              Help us improve - Why are you canceling? (Optional)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {reasons.map((reasonOption) => (
                <button
                  key={reasonOption}
                  onClick={() => setReason(reason === reasonOption ? '' : reasonOption)}
                  className={`p-2 sm:p-3 text-xs sm:text-sm border rounded-md transition-colors text-left ${
                    reason === reasonOption
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-border hover:bg-muted'
                  }`}
                >
                  {reasonOption}
                </button>
              ))}
            </div>
          </div>

          {reason && (
            <div>
              <label className="block text-xs sm:text-sm font-medium text-foreground mb-2">
                Any additional feedback? (Optional)
              </label>
              <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Tell us more about your experience..."
                className="w-full p-3 border border-border rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm"
                rows={3}
              />
            </div>
          )}
        </div>

        {/* Alternative Options */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 sm:p-4">
          <h4 className="text-sm sm:text-base font-medium text-blue-900 mb-2 flex items-center">
            <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            Before you go, consider these options:
          </h4>
          <ul className="text-xs sm:text-sm text-blue-800 space-y-1">
            <li className="leading-tight">• Need help? Contact our support team for assistance</li>
            <li className="leading-tight">• Temporary break? You can pause your subscription instead</li>
            <li className="leading-tight">• Budget concerns? Check if we have any current promotions</li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3 pt-4">
          <button
            onClick={handleClose}
            className="w-full px-4 py-3 sm:py-2 border border-border rounded-md hover:bg-muted transition-colors text-sm sm:text-base font-medium"
            disabled={isLoading}
          >
            Keep My Subscription
          </button>
          <button
            onClick={handleConfirm}
            disabled={isLoading}
            className="w-full bg-red-600 text-white px-4 py-3 sm:py-2 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm sm:text-base font-medium"
          >
            {isLoading ? (
              <div className="flex items-center justify-center space-x-2">
                <svg className="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                <span>Canceling...</span>
              </div>
            ) : (
              'Yes, Cancel Subscription'
            )}
          </button>
        </div>

        {/* Support Contact */}
        <div className="text-center text-sm text-muted-foreground border-t border-border pt-4">
          <p>
            Need help or have questions?{' '}
            <a
              href={getSupportEmailLink('Subscription Cancellation Question')}
              className="text-primary hover:text-primary/80 font-medium"
            >
              Contact our support team
            </a>
          </p>
        </div>
      </div>
    </Modal>
  )
}
