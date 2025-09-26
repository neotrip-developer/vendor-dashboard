'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
// import { Badge } from '@/components/ui/badge'
import { CheckCircle } from 'lucide-react'

export default function PreviewStep({ formData }) {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
          <CheckCircle className="w-6 h-6 text-green-600" />
        </div>
        <h2 className="text-xl font-semibold mb-2">Review Your Information</h2>
        <p className="text-muted-foreground">
          Please review your details before creating your account
        </p>
      </div>

      <div className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Contact Information</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="space-y-2">
              <div className="flex justify-between">
                <dt className="font-medium">Mobile Number:</dt>
                <dd>{formData.mobile}</dd>
              </div>
            </dl>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Business Information</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="space-y-2">
              <div className="flex justify-between">
                <dt className="font-medium">Business Name:</dt>
                <dd>{formData.businessName}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="font-medium">Business Type:</dt>
                <dd>{formData.businessType}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="font-medium">Industry:</dt>
                <dd>{formData.industry}</dd>
              </div>
              {formData.employeeCount && (
                <div className="flex justify-between">
                  <dt className="font-medium">Employees:</dt>
                  <dd>{formData.employeeCount}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="font-medium">Address:</dt>
                <dd className="text-right max-w-xs">{formData.businessAddress}</dd>
              </div>
              {formData.businessDescription && (
                <div>
                  <dt className="font-medium">Description:</dt>
                  <dd className="mt-1 text-sm text-muted-foreground">
                    {formData.businessDescription}
                  </dd>
                </div>
              )}
            </dl>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Agreements</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                {/* <Badge variant="secondary" className="bg-green-100 text-green-800"> */}
                  ✓ Accepted
                {/* </Badge> */}
                <span className="text-sm">Terms of Service</span>
              </div>
              <div className="flex items-center gap-2">
                {/* <Badge variant="secondary" className="bg-green-100 text-green-800"> */}
                  ✓ Accepted
                {/* </Badge> */}
                <span className="text-sm">Privacy Policy</span>
              </div>
              {formData.marketingEmails && (
                <div className="flex items-center gap-2">
                  {/* <Badge variant="secondary" className="bg-blue-100 text-blue-800"> */}
                    ✓ Opted In
                  {/* </Badge> */}
                  <span className="text-sm">Marketing Communications</span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
