'use client'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Smartphone } from 'lucide-react'

export default function MobileStep({ formData, updateFormData, errors }) {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
          <Smartphone className="w-6 h-6 text-blue-600" />
        </div>
        <h2 className="text-xl font-semibold mb-2">Enter Your Mobile Number</h2>
        <p className="text-muted-foreground">
          We'll send you a verification code to confirm your number
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <Label htmlFor="mobile">Mobile Number</Label>
          <Input
            id="mobile"
            type="tel"
            placeholder="+1 (555) 000-0000"
            value={formData.mobile || ''}
            onChange={(e) => updateFormData('mobile', e.target.value)}
            className={errors.mobile ? 'border-red-500' : ''}
          />
          {errors.mobile && (
            <p className="text-sm text-red-500 mt-1">{errors.mobile}</p>
          )}
        </div>
      </div>
    </div>
  )
}
