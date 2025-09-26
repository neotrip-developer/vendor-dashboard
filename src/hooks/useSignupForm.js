'use client'

import { useState } from 'react'
import { validateStep } from '@/lib/utils/validation'
import { submitSignupData } from '@/lib/utils/api'

const initialFormData = {
  mobile: '',
  otp: '',
  password: '',
  confirmPassword: '',
  businessName: '',
  businessType: '',
  industry: '',
  employeeCount: '',
  businessAddress: '',
  businessDescription: '',
  acceptTerms: false,
  acceptPrivacy: false,
  marketingEmails: false,
}

export function useSignupForm() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState(initialFormData)
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const validateCurrentStep = async () => {
    setIsLoading(true)
    const stepErrors = await validateStep(currentStep, formData)
    setErrors(stepErrors)
    setIsLoading(false)
    return Object.keys(stepErrors).length === 0
  }

  const nextStep = () => {
    setCurrentStep(prev => Math.min(prev + 1, 6))
  }

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1))
  }

  const submitForm = async () => {
    setIsLoading(true)
    try {
      const result = await submitSignupData(formData)
      console.log('Signup successful:', result)
      // Handle successful submission (e.g., redirect to dashboard)
    } catch (error) {
      console.error('Signup failed:', error)
      // Handle submission error
    } finally {
      setIsLoading(false)
    }
  }

  return {
    currentStep,
    formData,
    errors,
    isLoading,
    nextStep,
    prevStep,
    updateFormData,
    validateCurrentStep,
    submitForm,
  }
}
