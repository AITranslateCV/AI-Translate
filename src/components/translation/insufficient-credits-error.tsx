'use client'

import { AlertTriangle, CreditCard, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useModalContext } from '@/hooks/useModalManager'

interface InsufficientCreditsErrorProps {
  required: number
  available: number
  modelName: string
  recommendation: {
    tier: string
    credits: number
    price: string
    description: string
  }
}

export function InsufficientCreditsError({
  required,
  available,
  modelName,
  recommendation
}: InsufficientCreditsErrorProps) {
  const { openSubscriptionModal } = useModalContext()
  const shortfall = required - available

  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-6 space-y-4">
      <div className="flex items-start space-x-3">
        <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
        <div className="flex-1">
          <h3 className="text-sm font-medium text-red-800">
            Insufficient Credits
          </h3>
          <p className="text-sm text-red-700 mt-1">
            You don't have enough credits to translate with {modelName}.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-md p-4 space-y-3">
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div>
            <span className="text-gray-500">Required:</span>
            <div className="font-medium text-red-600">{required} credits</div>
          </div>
          <div>
            <span className="text-gray-500">Available:</span>
            <div className="font-medium">{available} credits</div>
          </div>
          <div>
            <span className="text-gray-500">Shortfall:</span>
            <div className="font-medium text-red-600">{shortfall} credits</div>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
        <div className="flex items-start space-x-3">
          <CreditCard className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <h4 className="text-sm font-medium text-blue-800">
              Recommended: {recommendation.tier.toUpperCase()} Plan
            </h4>
            <div className="text-sm text-blue-700 mt-1 space-y-1">
              <div>• {recommendation.credits.toLocaleString()} credits per month</div>
              <div>• {recommendation.price}</div>
              <div>• {recommendation.description}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          onClick={openSubscriptionModal}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
        >
          <CreditCard className="h-4 w-4 mr-2" />
          Upgrade Now
        </Button>
        <Button 
          variant="outline" 
          className="flex-1"
          onClick={() => window.open('/pricing', '_blank')}
        >
          View All Plans
          <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
      </div>

      <div className="text-xs text-gray-500 text-center">
        💡 Tip: Premium models provide higher quality translations but require more credits
      </div>
    </div>
  )
}
