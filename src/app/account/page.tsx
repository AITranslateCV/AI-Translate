'use client'

import { useState, useEffect, useCallback } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { 
  User, 
  CreditCard, 
  Calendar, 
  Zap, 
  Crown, 
  Settings,
  AlertTriangle,
  CheckCircle,
  XCircle
} from 'lucide-react'
import { toast } from 'sonner'
import { CancelSubscriptionModal } from '@/components/subscription/cancel-subscription-modal'
import { UpgradeConfirmationModal } from '@/components/subscription/upgrade-confirmation-modal'
import { useModalContext } from '@/hooks/useModalManager'

interface SubscriptionData {
  id: string | null
  status: string
  product: {
    id: string
    name: string
    price: number
    billing_period: string
  }
  current_period_end_date: string | null
  next_transaction_date: string | null
  canceled_at: string | null
}

export default function AccountPage() {
  const { user, isLoading: authLoading, refreshUser } = useAuth()
  const { openSubscriptionModal } = useModalContext()
  const [subscription, setSubscription] = useState<SubscriptionData | null>(null)
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(false)
  const [lastFetchTime, setLastFetchTime] = useState<number>(0)
  const [hasInitialFetch, setHasInitialFetch] = useState(false)
  const [showCancelModal, setShowCancelModal] = useState(false)
  const [showUpgradeModal, setShowUpgradeModal] = useState(false)
  const [pendingUpgradeProductId, setPendingUpgradeProductId] = useState<string | null>(null)

  // Helper function to get button variant based on subscription tier
  const getButtonVariant = (currentTier: string) => {
    return currentTier === 'free' ? 'default' : 'outline'
  }

  // Helper function to get button text based on subscription tier
  const getButtonText = (currentTier: string, targetTier: string) => {
    if (currentTier === 'free') return 'Upgrade'
    return `Switch to ${targetTier}`
  }

  const fetchSubscription = useCallback(async () => {
    if (!user?.id) return

    // Prevent frequent API calls (debounce with 2 seconds)
    const now = Date.now()
    if (now - lastFetchTime < 2000) {
      console.log('Skipping subscription fetch - too frequent')
      return
    }

    try {
      setLoading(true)
      setLastFetchTime(now)
      const response = await fetch(`/api/subscription?userId=${user.id}`)
      const result = await response.json()

      if (result.success) {
        setSubscription(result.data)

        // Check for data inconsistency and sync if needed
        await syncSubscriptionData(result.data)
      } else {
        toast.error(result.error || 'Failed to load subscription')
      }
    } catch (error) {
      console.error('Error fetching subscription:', error)
      toast.error('Failed to load subscription')
    } finally {
      setLoading(false)
      setHasInitialFetch(true)
    }
  }, [user?.id, lastFetchTime])

  // Sync subscription data if there's inconsistency
  const syncSubscriptionData = useCallback(async (subscriptionData: any) => {
    if (!user?.id || !subscriptionData) return

    // Determine correct tier based on subscription data
    let correctTier = 'free'
    if (subscriptionData.status === 'free') {
      correctTier = 'free'
    } else if (subscriptionData.product?.id === 'prod_4FOFURSvqN9UBi7NItKt2L') {
      correctTier = 'starter'
    } else if (subscriptionData.product?.id === 'prod_2rDcLfqsJGNUVV0RKTFMBI') {
      correctTier = 'pro'
    } else if (subscriptionData.product?.id === 'prod_1KSsE8GKuH6D1clwu7FOYx') {
      correctTier = 'enterprise'
    }

    // Check if user's subscription tier matches the subscription data
    if (user.subscriptionTier !== correctTier) {
      console.log(`Subscription data inconsistency detected: user.subscriptionTier=${user.subscriptionTier}, correct=${correctTier}`)

      try {
        // Refresh user data to get the latest from database
        await refreshUser()
      } catch (error) {
        console.error('Error refreshing user data:', error)
      }
    }
  }, [user?.id, user?.subscriptionTier, refreshUser])

  const handleUpgrade = (planId: string) => {
    setPendingUpgradeProductId(planId)
    setShowUpgradeModal(true)
  }

  const confirmUpgrade = () => {
    if (pendingUpgradeProductId) {
      openSubscriptionModal()
      setShowUpgradeModal(false)
      setPendingUpgradeProductId(null)
    }
  }

  const getTargetPlanInfo = (productId: string) => {
    const planMap: Record<string, { name: string, credits: number }> = {
      'prod_4FOFURSvqN9UBi7NItKt2L': { name: 'starter', credits: 10000 },
      'prod_2rDcLfqsJGNUVV0RKTFMBI': { name: 'pro', credits: 25000 },
      'prod_1KSsE8GKuH6D1clwu7FOYx': { name: 'enterprise', credits: 75000 }
    }
    return planMap[productId] || { name: 'unknown', credits: 0 }
  }

  const handleCancelSubscription = async () => {
    if (!user?.id || !subscription?.id) return

    try {
      setActionLoading(true)
      const response = await fetch('/api/subscription/cancel', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: user.id
        }),
      })

      const result = await response.json()

      if (result.success) {
        toast.success('Subscription canceled successfully. You\'ll retain access until the end of your billing period.')
        setShowCancelModal(false)
        await fetchSubscription()
        await refreshUser()
      } else {
        toast.error(result.error || 'Failed to cancel subscription')
      }
    } catch (error) {
      console.error('Error canceling subscription:', error)
      toast.error('Failed to cancel subscription')
    } finally {
      setActionLoading(false)
    }
  }

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'N/A'
    return new Date(dateString).toLocaleDateString()
  }

  const getTierBadge = (tier: string) => {
    switch (tier) {
      case 'free':
        return <Badge variant="secondary">Free</Badge>
      case 'starter':
        return <Badge variant="outline">Starter</Badge>
      case 'pro':
        return <Badge className="bg-blue-500">Pro</Badge>
      case 'enterprise':
        return <Badge className="bg-purple-500">Enterprise</Badge>
      default:
        return <Badge variant="secondary">{tier}</Badge>
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return (
          <Badge className="bg-green-500">
            <CheckCircle className="h-3 w-3 mr-1" />
            Active
          </Badge>
        )
      case 'canceled':
        return (
          <Badge variant="destructive">
            <XCircle className="h-3 w-3 mr-1" />
            Canceled
          </Badge>
        )
      case 'free':
        return (
          <Badge variant="secondary">
            Free Plan
          </Badge>
        )
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  useEffect(() => {
    if (user?.id && !hasInitialFetch) {
      fetchSubscription()
    }
  }, [user?.id, fetchSubscription, hasInitialFetch])

  // Show loading state while authentication is being determined
  if (authLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading account information...</p>
        </div>
      </div>
    )
  }

  // Show sign-in prompt only after loading is complete and no user is found
  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Please sign in to view your account</h1>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Account Settings</h1>
        <p className="text-muted-foreground">
          Manage your account, subscription, and billing information.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* User Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Profile Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Email</label>
              <p className="text-sm">{user.email}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Account Type</label>
              <div className="flex items-center gap-2 mt-1">
                {getTierBadge(user.subscriptionTier)}
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Credits Remaining</label>
              <div className="flex items-center gap-2 mt-1">
                <Zap className="h-4 w-4 text-yellow-500" />
                <span className="font-medium">{user.creditsRemaining?.toLocaleString() || 0}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Subscription Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Subscription Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-4">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary mx-auto"></div>
                <p className="mt-2 text-sm text-muted-foreground">Loading subscription...</p>
              </div>
            ) : subscription ? (
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Plan</label>
                  <p className="text-sm font-medium">{subscription.product.name}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Status</label>
                  <div className="mt-1">
                    {getStatusBadge(subscription.status)}
                  </div>
                </div>
                {subscription.product.price > 0 && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Price</label>
                    <p className="text-sm">${subscription.product.price}/{subscription.product.billing_period}</p>
                  </div>
                )}
                {subscription.current_period_end_date && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">
                      {subscription.canceled_at ? 'Access Until' : 'Next Billing Date'}
                    </label>
                    <div className="flex items-center gap-2 mt-1">
                      <Calendar className="h-4 w-4" />
                      <span className="text-sm">{formatDate(subscription.current_period_end_date)}</span>
                    </div>
                  </div>
                )}
                {subscription.canceled_at && (
                  <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-md">
                    <div className="flex items-center gap-2 text-yellow-800 dark:text-yellow-200">
                      <AlertTriangle className="h-4 w-4" />
                      <span className="text-sm font-medium">Subscription Canceled</span>
                    </div>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
                      Your subscription was canceled on {formatDate(subscription.canceled_at)}. 
                      You'll retain access until {formatDate(subscription.current_period_end_date)}.
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No subscription information available</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Subscription Actions */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Subscription Management
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {user.subscriptionTier === 'free' ? (
              <div>
                <p className="text-sm text-muted-foreground mb-4">
                  Upgrade to a paid plan to access premium features and translation history.
                </p>
                <div className="flex gap-2">
                  <Button onClick={() => handleUpgrade('prod_4FOFURSvqN9UBi7NItKt2L')}>
                    <Crown className="h-4 w-4 mr-2" />
                    Upgrade to Starter
                  </Button>
                  <Button variant="outline" onClick={() => handleUpgrade('prod_2rDcLfqsJGNUVV0RKTFMBI')}>
                    Upgrade to Pro
                  </Button>
                  <Button variant="outline" onClick={() => handleUpgrade('prod_1KSsE8GKuH6D1clwu7FOYx')}>
                    Upgrade to Enterprise
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <div className="mb-4">
                    <p className="text-sm text-muted-foreground mb-2">
                      Manage your current subscription or upgrade to a higher plan.
                    </p>
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                      <div className="flex items-start space-x-2">
                        <svg className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <div className="text-sm text-blue-800">
                          <strong>Important:</strong> Subscription changes take effect immediately and will reset your credits to the new plan's monthly allocation.
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <h4 className="text-sm font-medium text-foreground">Change Subscription Plan</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {/* Starter Plan */}
                      <div className={`border rounded-lg p-3 ${user.subscriptionTier === 'starter' ? 'border-primary bg-primary/5' : 'border-border'}`}>
                        <div className="flex items-center justify-between mb-2">
                          <h5 className="font-medium text-sm">Starter</h5>
                          {user.subscriptionTier === 'starter' && (
                            <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded-full">Current</span>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground mb-2">$9.99/month</p>
                        <p className="text-xs text-muted-foreground mb-3">10,000 credits</p>
                        {user.subscriptionTier !== 'starter' && (
                          <Button
                            size="sm"
                            variant={getButtonVariant(user.subscriptionTier)}
                            onClick={() => handleUpgrade('prod_4FOFURSvqN9UBi7NItKt2L')}
                            className="w-full"
                          >
                            {getButtonText(user.subscriptionTier, 'Starter')}
                          </Button>
                        )}
                      </div>

                      {/* Pro Plan */}
                      <div className={`border rounded-lg p-3 ${user.subscriptionTier === 'pro' ? 'border-primary bg-primary/5' : 'border-border'}`}>
                        <div className="flex items-center justify-between mb-2">
                          <h5 className="font-medium text-sm">Pro</h5>
                          {user.subscriptionTier === 'pro' && (
                            <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded-full">Current</span>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground mb-2">$19.99/month</p>
                        <p className="text-xs text-muted-foreground mb-3">25,000 credits</p>
                        {user.subscriptionTier !== 'pro' && (
                          <Button
                            size="sm"
                            variant={getButtonVariant(user.subscriptionTier)}
                            onClick={() => handleUpgrade('prod_2rDcLfqsJGNUVV0RKTFMBI')}
                            className="w-full"
                          >
                            {['free', 'starter'].includes(user.subscriptionTier) ? 'Upgrade' : 'Switch to Pro'}
                          </Button>
                        )}
                      </div>

                      {/* Enterprise Plan */}
                      <div className={`border rounded-lg p-3 ${user.subscriptionTier === 'enterprise' ? 'border-primary bg-primary/5' : 'border-border'}`}>
                        <div className="flex items-center justify-between mb-2">
                          <h5 className="font-medium text-sm">Enterprise</h5>
                          {user.subscriptionTier === 'enterprise' && (
                            <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded-full">Current</span>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground mb-2">$49.99/month</p>
                        <p className="text-xs text-muted-foreground mb-3">75,000 credits</p>
                        {user.subscriptionTier !== 'enterprise' && (
                          <Button
                            size="sm"
                            variant={getButtonVariant(user.subscriptionTier)}
                            onClick={() => handleUpgrade('prod_1KSsE8GKuH6D1clwu7FOYx')}
                            className="w-full"
                          >
                            {['free', 'starter', 'pro'].includes(user.subscriptionTier) ? 'Upgrade' : 'Switch to Enterprise'}
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                
                <Separator />
                
                <div>
                  <p className="text-sm text-muted-foreground mb-4">
                    Cancel your subscription. You'll retain access until the end of your current billing period.
                  </p>
                  <Button
                    variant="destructive"
                    onClick={() => setShowCancelModal(true)}
                    disabled={actionLoading || subscription?.canceled_at !== null}
                  >
                    Cancel Subscription
                  </Button>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Cancel Subscription Modal */}
      <CancelSubscriptionModal
        isOpen={showCancelModal}
        onClose={() => setShowCancelModal(false)}
        onConfirm={handleCancelSubscription}
        isLoading={actionLoading}
        subscriptionPlan={subscription?.product?.name || 'subscription'}
        nextBillingDate={subscription?.current_period_end_date ? formatDate(subscription.current_period_end_date) : undefined}
      />

      {/* Upgrade Confirmation Modal */}
      {pendingUpgradeProductId && (
        <UpgradeConfirmationModal
          isOpen={showUpgradeModal}
          onClose={() => {
            setShowUpgradeModal(false)
            setPendingUpgradeProductId(null)
          }}
          onConfirm={confirmUpgrade}
          isLoading={actionLoading}
          currentPlan={user?.subscriptionTier || 'free'}
          targetPlan={getTargetPlanInfo(pendingUpgradeProductId).name}
          currentCredits={user?.creditsRemaining || 0}
          newCredits={getTargetPlanInfo(pendingUpgradeProductId).credits}
        />
      )}
    </div>
  )
}
