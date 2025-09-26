'use client'

import { useState, useRef, useEffect } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Shield } from 'lucide-react'
import { useTimer } from '@/hooks/useTimer'

export default function OTPStep({ formData, updateFormData, errors }) {
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const inputRefs = useRef([])
  const { timeLeft, isActive, startTimer, resetTimer } = useTimer(60)

  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus()
    }
  }, [])

  const handleInputChange = (index, value) => {
    if (value.length > 1) return

    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)

    // Auto focus to next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }

    // Update form data
    updateFormData('otp', newOtp.join(''))
  }

  const handleKeyDown = (index, e) => {
    // Handle backspace
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handleResendOTP = () => {
    setOtp(['', '', '', '', '', ''])
    resetTimer()
    startTimer()
    updateFormData('otp', '')
    inputRefs.current[0]?.focus()
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
          <Shield className="w-6 h-6 text-green-600" />
        </div>
        <h2 className="text-xl font-semibold mb-2">Verify Your Number</h2>
        <p className="text-muted-foreground">
          Enter the 6-digit code sent to {formData.mobile}
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <Label>Verification Code</Label>
          <div className="flex gap-3 justify-center mt-2">
            {otp.map((digit, index) => (
              <Input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleInputChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className={`w-12 h-12 text-center text-lg font-semibold ${
                  errors.otp ? 'border-red-500' : ''
                }`}
              />
            ))}
          </div>
          {errors.otp && (
            <p className="text-sm text-red-500 mt-2 text-center">{errors.otp}</p>
          )}
        </div>

        <div className="text-center">
          {isActive ? (
            <p className="text-sm text-muted-foreground">
              Resend code in {timeLeft} seconds
            </p>
          ) : (
            <Button
              variant="link"
              onClick={handleResendOTP}
              className="text-blue-600 hover:text-blue-800"
            >
              Resend Code
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
