'use client'

import { ModalContext, useModalManager } from '@/hooks/useModalManager'
import { LoginModal } from '@/components/auth/login-modal'
import { SubscriptionModal } from '@/components/subscription/subscription-modal'
import { useAuth } from '@/hooks/useAuth'

interface ModalProviderProps {
  children: React.ReactNode
}

export function ModalProvider({ children }: ModalProviderProps) {
  const modalManager = useModalManager()
  const { user } = useAuth()

  const handleLoginSuccess = () => {
    modalManager.closeLoginModal()
    // If user still needs premium access, show subscription modal
    if (user?.subscriptionTier === 'free') {
      // Don't automatically open subscription modal
      // Let the user decide when they want to upgrade
    }
  }

  const handleSubscriptionSuccess = () => {
    modalManager.closeSubscriptionModal()
  }

  const handleSubscriptionRequireLogin = () => {
    modalManager.closeSubscriptionModal()
    modalManager.openLoginModal()
  }

  return (
    <ModalContext.Provider value={modalManager}>
      {children}
      
      {/* Global Login Modal */}
      <LoginModal
        isOpen={modalManager.isLoginModalOpen}
        onClose={modalManager.closeLoginModal}
        onSuccess={handleLoginSuccess}
      />
      
      {/* Global Subscription Modal */}
      <SubscriptionModal
        isOpen={modalManager.isSubscriptionModalOpen}
        onClose={modalManager.closeSubscriptionModal}
        onSuccess={handleSubscriptionSuccess}
        onRequireLogin={handleSubscriptionRequireLogin}
      />
    </ModalContext.Provider>
  )
}
