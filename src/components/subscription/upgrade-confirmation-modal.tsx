'use client'

import { useState } from 'react'
import { Modal } from '@/components/ui/modal'
import { getSupportEmailLink } from '@/lib/config'

interface UpgradeConfirmationModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  isLoading?: boolean
  currentPlan: string
  targetPlan: string
  currentCredits: number
  newCredits: number
}

const planNames: Record<string, string> = {
  'free': 'Free Plan',
  'starter': 'Starter Plan',
  'pro': 'Pro Plan',
  'enterprise': 'Enterprise Plan'
}

const planCredits: Record<string, number> = {
  'free': 100,
  'starter': 10000,
  'pro': 25000,
  'enterprise': 75000
}

export function UpgradeConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  isLoading = false,
  currentPlan,
  targetPlan,
  currentCredits,
  newCredits
}: UpgradeConfirmationModalProps) {
  const [hasReadWarning, setHasReadWarning] = useState(false)

  const handleConfirm = () => {
    onConfirm()
    setHasReadWarning(false)
  }

  const handleClose = () => {
    onClose()
    setHasReadWarning(false)
  }

  const currentPlanName = planNames[currentPlan] || currentPlan
  const targetPlanName = planNames[targetPlan] || targetPlan

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Confirm Subscription Change" size="md">
      <div className="space-y-4 sm:space-y-6">
        {/* Header Message */}
        <div className="text-center">
          <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
            <svg className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2">
            Upgrade to {targetPlanName}
          </h3>
          <p className="text-sm sm:text-base text-muted-foreground">
            You're about to change from <span className="font-medium text-foreground">{currentPlanName}</span> to <span className="font-medium text-foreground">{targetPlanName}</span>
          </p>
        </div>

        {/* Important Warning */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 sm:p-4">
          <div className="flex items-start space-x-2 sm:space-x-3">
            <svg className="w-5 h-5 sm:w-6 sm:h-6 text-amber-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
            <div className="flex-1">
              <h4 className="text-sm sm:text-base font-medium text-amber-900 mb-2">⚠️ Important: Immediate Changes</h4>
              <ul className="text-xs sm:text-sm text-amber-800 space-y-1">
                <li>• <strong>Subscription changes take effect immediately</strong></li>
                <li>• <strong>Your current credits will be reset</strong></li>
                <li>• <strong>You will be charged for the new plan right away</strong></li>
                <li>• <strong>This action cannot be undone</strong></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Credits Change Details */}
        <div className="bg-muted/50 rounded-lg p-3 sm:p-4">
          <h4 className="text-sm sm:text-base font-medium text-foreground mb-3 flex items-center">
            <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            Credits Change Details:
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-sm">
            <div className="bg-red-50 border border-red-200 rounded p-3">
              <div className="text-red-700 font-medium mb-1 text-xs sm:text-sm">Current Credits</div>
              <div className="text-xl sm:text-2xl font-bold text-red-900">{currentCredits.toLocaleString()}</div>
              <div className="text-red-600 text-xs">Will be lost</div>
            </div>
            <div className="bg-green-50 border border-green-200 rounded p-3">
              <div className="text-green-700 font-medium mb-1 text-xs sm:text-sm">New Credits</div>
              <div className="text-xl sm:text-2xl font-bold text-green-900">{newCredits.toLocaleString()}</div>
              <div className="text-green-600 text-xs">Full monthly allocation</div>
            </div>
          </div>
          
          {currentCredits > newCredits && (
            <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded">
              <div className="flex items-center space-x-2 text-red-800">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
                <span className="text-sm font-medium">
                  Warning: You'll lose {(currentCredits - newCredits).toLocaleString()} credits
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Plan Comparison */}
        <div className="bg-muted/50 rounded-lg p-3 sm:p-4">
          <h4 className="text-sm sm:text-base font-medium text-foreground mb-3">Plan Comparison:</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-sm">
            <div>
              <div className="font-medium text-muted-foreground mb-2 text-xs sm:text-sm">Current: {currentPlanName}</div>
              <ul className="space-y-1 text-muted-foreground text-xs sm:text-sm">
                <li>• {planCredits[currentPlan]?.toLocaleString() || 'N/A'} credits/month</li>
                {currentPlan === 'free' && <li>• Limited features</li>}
                {currentPlan === 'starter' && <li>• Basic features</li>}
                {currentPlan === 'pro' && <li>• Advanced features</li>}
                {currentPlan === 'enterprise' && <li>• All features</li>}
              </ul>
            </div>
            <div>
              <div className="font-medium text-foreground mb-2 text-xs sm:text-sm">New: {targetPlanName}</div>
              <ul className="space-y-1 text-foreground text-xs sm:text-sm">
                <li>• {planCredits[targetPlan]?.toLocaleString() || 'N/A'} credits/month</li>
                {targetPlan === 'starter' && <li>• Basic features</li>}
                {targetPlan === 'pro' && <li>• Advanced features</li>}
                {targetPlan === 'enterprise' && <li>• All features + priority support</li>}
              </ul>
            </div>
          </div>
        </div>

        {/* Confirmation Checkbox */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 sm:p-4">
          <label className="flex items-start space-x-2 sm:space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={hasReadWarning}
              onChange={(e) => setHasReadWarning(e.target.checked)}
              className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded flex-shrink-0"
            />
            <span className="text-xs sm:text-sm text-gray-700 leading-tight">
              I understand that this subscription change will take effect immediately,
              my current credits will be reset to the new plan's allocation,
              and I will be charged for the new plan right away.
            </span>
          </label>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3 pt-4">
          <button
            onClick={handleConfirm}
            disabled={isLoading || !hasReadWarning}
            className="w-full bg-blue-600 text-white px-4 py-3 sm:py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm sm:text-base font-medium"
          >
            {isLoading ? (
              <div className="flex items-center justify-center space-x-2">
                <svg className="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                <span>Processing...</span>
              </div>
            ) : (
              `Confirm Upgrade to ${targetPlanName}`
            )}
          </button>
          <button
            onClick={handleClose}
            className="w-full px-4 py-3 sm:py-2 border border-border rounded-md hover:bg-muted transition-colors text-sm sm:text-base"
            disabled={isLoading}
          >
            Cancel
          </button>
        </div>

        {/* Support Contact */}
        <div className="text-center text-sm text-muted-foreground border-t border-border pt-4">
          <p>
            Questions about upgrading?{' '}
            <a
              href={getSupportEmailLink('Subscription Upgrade Question')}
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
