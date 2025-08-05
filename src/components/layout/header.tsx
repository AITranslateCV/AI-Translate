'use client'

import Link from 'next/link'
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { useModalContext } from '@/hooks/useModalManager'
import { supabase } from '@/lib/supabase'
import { getCompanyName } from '@/lib/config'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()
  const { user, isLoading } = useAuth()
  const companyName = getCompanyName()

  // Safely get modal context with fallback
  let openLoginModal: (() => void) | undefined
  try {
    const modalContext = useModalContext()
    openLoginModal = modalContext.openLoginModal
  } catch (error) {
    // Fallback if modal context is not available
    openLoginModal = () => {
      console.warn('Modal context not available')
    }
  }

  const handleSignOut = async () => {
    try {
      await supabase.auth.signOut()
      // The auth state change will be handled by the useAuth hook
    } catch (error) {
      console.error('Sign out error:', error)
    }
  }

  const isActivePath = (path: string) => {
    if (path === '/') {
      return pathname === '/'
    }
    return pathname.startsWith(path)
  }

  return (
    <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
              <span className="text-primary-foreground font-bold text-lg">AI</span>
            </div>
            <span className="font-bold text-xl text-foreground">Translate CV</span>
          </Link>

          {/* Navigation - Desktop */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link
              href="/"
              className={`transition-colors ${
                isActivePath('/')
                  ? 'text-foreground font-medium'
                  : 'text-muted-foreground hover:text-primary'
              }`}
            >
              Translate
            </Link>
            <Link
              href="/models"
              className={`transition-colors ${
                isActivePath('/models')
                  ? 'text-foreground font-medium'
                  : 'text-muted-foreground hover:text-primary'
              }`}
            >
              Models
            </Link>
            <Link
              href="/pricing"
              className={`transition-colors ${
                isActivePath('/pricing')
                  ? 'text-foreground font-medium'
                  : 'text-muted-foreground hover:text-primary'
              }`}
            >
              Pricing
            </Link>
            {user && (
              <Link
                href="/history"
                className={`transition-colors ${
                  isActivePath('/history')
                    ? 'text-foreground font-medium'
                    : 'text-muted-foreground hover:text-primary'
                }`}
              >
                History
              </Link>
            )}
            <Link
              href="/about"
              className={`transition-colors ${
                isActivePath('/about')
                  ? 'text-foreground font-medium'
                  : 'text-muted-foreground hover:text-primary'
              }`}
            >
              About
            </Link>
          </nav>

          {/* Auth Buttons - Desktop */}
          <div className="hidden md:flex items-center space-x-4">
            {isLoading ? (
              <div className="flex items-center space-x-2">
                <div className="w-16 h-4 bg-muted animate-pulse rounded"></div>
                <div className="w-12 h-6 bg-muted animate-pulse rounded"></div>
              </div>
            ) : user ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-muted-foreground">
                    Welcome, {user.email}
                  </span>
                  {user.subscriptionTier !== 'free' && (
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                      ✨ {user.subscriptionTier.charAt(0).toUpperCase() + user.subscriptionTier.slice(1)}
                    </span>
                  )}
                  {user.subscriptionTier === 'free' && user.creditsRemaining > 0 && (
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 border border-green-200">
                      {user.creditsRemaining} credits
                    </span>
                  )}
                </div>
                <div className="flex items-center space-x-3 border-l border-border pl-4">
                  <Link
                    href="/account"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    Account Settings
                  </Link>
                  <button
                    onClick={handleSignOut}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <>
                <button
                  onClick={openLoginModal}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Sign In
                </button>
                <button
                  onClick={openLoginModal}
                  className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors"
                >
                  Get Started
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg hover:bg-muted transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col space-y-4">
              <Link
                href="/"
                className={`transition-colors ${
                  isActivePath('/')
                    ? 'text-foreground font-medium'
                    : 'text-muted-foreground hover:text-primary'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Translate
              </Link>
              <Link
                href="/models"
                className={`transition-colors ${
                  isActivePath('/models')
                    ? 'text-foreground font-medium'
                    : 'text-muted-foreground hover:text-primary'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Models
              </Link>
              <Link
                href="/pricing"
                className={`transition-colors ${
                  isActivePath('/pricing')
                    ? 'text-foreground font-medium'
                    : 'text-muted-foreground hover:text-primary'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Pricing
              </Link>
              {user && (
                <Link
                  href="/history"
                  className={`transition-colors ${
                    isActivePath('/history')
                      ? 'text-foreground font-medium'
                      : 'text-muted-foreground hover:text-primary'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  History
                </Link>
              )}
              <Link
                href="/about"
                className={`transition-colors ${
                  isActivePath('/about')
                    ? 'text-foreground font-medium'
                    : 'text-muted-foreground hover:text-primary'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <div className="flex flex-col space-y-2 pt-4 border-t border-border">
                {user ? (
                  <>
                    <div className="flex flex-col space-y-1">
                      <span className="text-sm text-muted-foreground">
                        Welcome, {user.email}
                      </span>
                      <div className="flex items-center space-x-2">
                        {user.subscriptionTier !== 'free' && (
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                            ✨ {user.subscriptionTier.charAt(0).toUpperCase() + user.subscriptionTier.slice(1)}
                          </span>
                        )}
                        {user.subscriptionTier === 'free' && user.creditsRemaining > 0 && (
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 border border-green-200">
                            {user.creditsRemaining} credits
                          </span>
                        )}
                      </div>
                    </div>
                    <Link
                      href="/account"
                      className="text-left text-muted-foreground hover:text-primary transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Account Settings
                    </Link>
                    <button
                      onClick={handleSignOut}
                      className="text-left text-muted-foreground hover:text-primary transition-colors"
                    >
                      Sign Out
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => {
                        openLoginModal()
                        setIsMenuOpen(false)
                      }}
                      className="text-left text-muted-foreground hover:text-primary transition-colors"
                    >
                      Sign In
                    </button>
                    <button
                      onClick={() => {
                        openLoginModal()
                        setIsMenuOpen(false)
                      }}
                      className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors text-left"
                    >
                      Get Started
                    </button>
                  </>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>


    </header>
  )
}
