'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function StepIndicator({ currentStep, steps }) {
  return (
    <Card className="shadow-lg h-fit sticky top-8">
      <CardHeader>
        <CardTitle className="text-lg">Sign Up Progress</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {steps.map((step, index) => {
            const stepNumber = index + 1
            const isCompleted = stepNumber < currentStep
            const isCurrent = stepNumber === currentStep
            const isUpcoming = stepNumber > currentStep

            return (
              <div key={step.id} className="flex items-start gap-4">
                {/* Step Circle */}
                <div
                  className={cn(
                    'flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-200',
                    {
                      'bg-green-500 text-white': isCompleted,
                      'bg-blue-500 text-white ring-4 ring-blue-100': isCurrent,
                      'bg-gray-200 text-gray-500': isUpcoming,
                    }
                  )}
                >
                  {isCompleted ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    stepNumber
                  )}
                </div>

                {/* Step Content */}
                <div className="flex-1 min-w-0">
                  <h3
                    className={cn(
                      'text-sm font-medium transition-colors',
                      {
                        'text-green-600': isCompleted,
                        'text-blue-600': isCurrent,
                        'text-gray-500': isUpcoming,
                      }
                    )}
                  >
                    {step.title}
                  </h3>
                  <p
                    className={cn(
                      'text-xs mt-1 transition-colors',
                      {
                        'text-green-500': isCompleted,
                        'text-blue-500': isCurrent,
                        'text-gray-400': isUpcoming,
                      }
                    )}
                  >
                    {step.description}
                  </p>
                </div>

                {/* Connecting Line */}
                {index < steps.length - 1 && (
                  <div
                    className={cn(
                      'absolute w-px h-8 ml-5 mt-10 transition-colors',
                      {
                        'bg-green-500': stepNumber < currentStep,
                        'bg-blue-500': stepNumber === currentStep,
                        'bg-gray-200': stepNumber >= currentStep,
                      }
                    )}
                    style={{ left: '44px' }}
                  />
                )}
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
