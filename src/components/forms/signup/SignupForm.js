'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import StepIndicator from './StepIndicator'
import MobileStep from '../steps/MobileStep'
import OTPStep from '../steps/OTPStep'
import PasswordStep from '../steps/PasswordStep'
import BusinessDetailsStep from '../steps/BusinessDetailsStep'
import TermsStep from '../steps/TermsStep'
import PreviewStep from '../steps/PreviewStep'

import { useSignupForm } from '@/hooks/useSignupForm'
import { SIGNUP_STEPS } from '@/lib/constants/signup'

const stepComponents = {
  1: MobileStep,
  2: OTPStep,
  3: PasswordStep,
  4: BusinessDetailsStep,
  5: TermsStep,
  6: PreviewStep,
}

export default function SignupForm() {
  const {
    currentStep,
    formData,
    errors,
    isLoading,
    nextStep,
    prevStep,
    updateFormData,
    validateCurrentStep,
    submitForm,
  } = useSignupForm()

  const CurrentStepComponent = stepComponents[currentStep]

  const handleNext = async () => {
    if (await validateCurrentStep()) {
      nextStep()
    }
  }

  const handlePrevious = () => {
    prevStep()
  }

  const handleSubmit = async () => {
    await submitForm()
  }

  return (
    <div className="flex gap-8">
      {/* Step Indicator */}

      {/* Main Form */}
      <div className="flex-1">
        <Card className="shadow-xl">
          <CardHeader className="pb-6">
            <CardTitle className="text-2xl font-bold text-center">
              Create Your Account
            </CardTitle>
            <p className="text-muted-foreground text-center">
              Step {currentStep} of {SIGNUP_STEPS.length}
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <CurrentStepComponent
              formData={formData}
              updateFormData={updateFormData}
              errors={errors}
              isLoading={isLoading}
            />

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-6">
              <Button
                type="button"
                variant="outline"
                onClick={handlePrevious}
                disabled={currentStep === 1 || isLoading}
                className="flex items-center gap-2"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </Button>

              {currentStep < SIGNUP_STEPS.length ? (
                <Button
                  type="button"
                  onClick={handleNext}
                  disabled={isLoading}
                  className="flex items-center gap-2"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button
                  type="button"
                  onClick={handleSubmit}
                  disabled={isLoading}
                  className="bg-green-600 hover:bg-green-700"
                >
                  {isLoading ? 'Creating Account...' : 'Create Account'}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="w-80 flex-shrink-0">
        <StepIndicator currentStep={currentStep} steps={SIGNUP_STEPS} />
      </div>
    </div>
  )
}
