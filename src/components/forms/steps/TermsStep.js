'use client'

import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { ScrollArea } from '@/components/ui/scroll-area'
import { FileText } from 'lucide-react'

export default function TermsStep({ formData, updateFormData, errors }) {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="mx-auto w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
          <FileText className="w-6 h-6 text-red-600" />
        </div>
        <h2 className="text-xl font-semibold mb-2">Terms & Conditions</h2>
        <p className="text-muted-foreground">
          Please review and accept our terms to complete your registration
        </p>
      </div>

      <div className="space-y-4">
        {/* Terms of Service */}
        <div className="border rounded-lg p-4">
          <h3 className="font-semibold mb-2">Terms of Service</h3>
          <ScrollArea className="h-32 w-full">
            <div className="text-sm text-muted-foreground space-y-2">
              <p>
                By using our service, you agree to comply with and be bound by the following terms and conditions.
              </p>
              <p>
                1. You must be at least 18 years old to use this service.
              </p>
              <p>
                2. You are responsible for maintaining the confidentiality of your account credentials.
              </p>
              <p>
                3. You agree not to use the service for any unlawful purposes.
              </p>
              <p>
                4. We reserve the right to terminate accounts that violate these terms.
              </p>
              <p>
                5. The service is provided "as is" without warranties of any kind.
              </p>
            </div>
          </ScrollArea>
        </div>

        {/* Privacy Policy */}
        <div className="border rounded-lg p-4">
          <h3 className="font-semibold mb-2">Privacy Policy</h3>
          <ScrollArea className="h-32 w-full">
            <div className="text-sm text-muted-foreground space-y-2">
              <p>
                We are committed to protecting your privacy and personal information.
              </p>
              <p>
                1. We collect information you provide directly to us.
              </p>
              <p>
                2. We use your information to provide and improve our services.
              </p>
              <p>
                3. We do not sell or rent your personal information to third parties.
              </p>
              <p>
                4. We implement security measures to protect your data.
              </p>
              <p>
                5. You can request deletion of your account and data at any time.
              </p>
            </div>
          </ScrollArea>
        </div>

        {/* Consent Checkboxes */}
        <div className="space-y-3">
          <div className="flex items-start space-x-3">
            <Checkbox
              id="acceptTerms"
              checked={formData.acceptTerms || false}
              onCheckedChange={(checked) => updateFormData('acceptTerms', checked)}
              className={errors.acceptTerms ? 'border-red-500' : ''}
            />
            <Label htmlFor="acceptTerms" className="text-sm leading-5">
              I have read and accept the{' '}
              <span className="text-blue-600 hover:underline cursor-pointer">
                Terms of Service
              </span>
            </Label>
          </div>

          <div className="flex items-start space-x-3">
            <Checkbox
              id="acceptPrivacy"
              checked={formData.acceptPrivacy || false}
              onCheckedChange={(checked) => updateFormData('acceptPrivacy', checked)}
              className={errors.acceptPrivacy ? 'border-red-500' : ''}
            />
            <Label htmlFor="acceptPrivacy" className="text-sm leading-5">
              I have read and accept the{' '}
              <span className="text-blue-600 hover:underline cursor-pointer">
                Privacy Policy
              </span>
            </Label>
          </div>

          <div className="flex items-start space-x-3">
            <Checkbox
              id="marketingEmails"
              checked={formData.marketingEmails || false}
              onCheckedChange={(checked) => updateFormData('marketingEmails', checked)}
            />
            <Label htmlFor="marketingEmails" className="text-sm leading-5">
              I want to receive marketing emails about new features and updates (optional)
            </Label>
          </div>

          {(errors.acceptTerms || errors.acceptPrivacy) && (
            <p className="text-sm text-red-500">
              Please accept the required terms to continue.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
