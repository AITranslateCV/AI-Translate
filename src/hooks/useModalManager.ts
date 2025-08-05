'use client'

import { useState, useCallback, createContext, useContext } from 'react'

interface ModalState {
  isLoginModalOpen: boolean
  isSubscriptionModalOpen: boolean
}

interface ModalActions {
  openLoginModal: () => void
  closeLoginModal: () => void
  openSubscriptionModal: () => void
  closeSubscriptionModal: () => void
  closeAllModals: () => void
}

interface ModalContextType extends ModalState, ModalActions {}

const ModalContext = createContext<ModalContextType | null>(null)

export const useModalManager = () => {
  const [modalState, setModalState] = useState<ModalState>({
    isLoginModalOpen: false,
    isSubscriptionModalOpen: false,
  })

  const openLoginModal = useCallback(() => {
    setModalState(prev => ({
      ...prev,
      isLoginModalOpen: true,
      isSubscriptionModalOpen: false, // Close subscription modal if open
    }))
  }, [])

  const closeLoginModal = useCallback(() => {
    setModalState(prev => ({
      ...prev,
      isLoginModalOpen: false,
    }))
  }, [])

  const openSubscriptionModal = useCallback(() => {
    setModalState(prev => ({
      ...prev,
      isSubscriptionModalOpen: true,
      isLoginModalOpen: false, // Close login modal if open
    }))
  }, [])

  const closeSubscriptionModal = useCallback(() => {
    setModalState(prev => ({
      ...prev,
      isSubscriptionModalOpen: false,
    }))
  }, [])

  const closeAllModals = useCallback(() => {
    setModalState({
      isLoginModalOpen: false,
      isSubscriptionModalOpen: false,
    })
  }, [])

  return {
    ...modalState,
    openLoginModal,
    closeLoginModal,
    openSubscriptionModal,
    closeSubscriptionModal,
    closeAllModals,
  }
}

export const useModalContext = () => {
  const context = useContext(ModalContext)
  if (!context) {
    throw new Error('useModalContext must be used within a ModalProvider')
  }
  return context
}

export { ModalContext }
