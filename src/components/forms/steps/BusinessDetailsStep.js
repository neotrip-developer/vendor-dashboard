'use client'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Building2 } from 'lucide-react'

export default function BusinessDetailsStep({ formData, updateFormData, errors }) {
  const businessTypes = [
    'Sole Proprietorship',
    'Partnership',
    'LLC',
    'Corporation',
    'Non-Profit',
    'Other',
  ]

  const industries = [
    'Technology',
    'Healthcare',
    'Finance',
    'Education',
    'Retail',
    'Manufacturing',
    'Food & Beverage',
    'Real Estate',
    'Transportation',
    'Other',
  ]

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="mx-auto w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
          <Building2 className="w-6 h-6 text-purple-600" />
        </div>
        <h2 className="text-xl font-semibold mb-2">Business Information</h2>
        <p className="text-muted-foreground">
          Tell us about your business to personalize your experience
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="businessName">Business Name *</Label>
          <Input
            id="businessName"
            value={formData.businessName || ''}
            onChange={(e) => updateFormData('businessName', e.target.value)}
            className={errors.businessName ? 'border-red-500' : ''}
          />
          {errors.businessName && (
            <p className="text-sm text-red-500 mt-1">{errors.businessName}</p>
          )}
        </div>

        <div>
          <Label htmlFor="businessType">Business Type *</Label>
          <Select
            value={formData.businessType || ''}
            onValueChange={(value) => updateFormData('businessType', value)}
          >
            <SelectTrigger className={errors.businessType ? 'border-red-500' : ''}>
              <SelectValue placeholder="Select business type" />
            </SelectTrigger>
            <SelectContent>
              {businessTypes.map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.businessType && (
            <p className="text-sm text-red-500 mt-1">{errors.businessType}</p>
          )}
        </div>

        <div>
          <Label htmlFor="industry">Industry *</Label>
          <Select
            value={formData.industry || ''}
            onValueChange={(value) => updateFormData('industry', value)}
          >
            <SelectTrigger className={errors.industry ? 'border-red-500' : ''}>
              <SelectValue placeholder="Select industry" />
            </SelectTrigger>
            <SelectContent>
              {industries.map((industry) => (
                <SelectItem key={industry} value={industry}>
                  {industry}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.industry && (
            <p className="text-sm text-red-500 mt-1">{errors.industry}</p>
          )}
        </div>

        <div>
          <Label htmlFor="employeeCount">Number of Employees</Label>
          <Select
            value={formData.employeeCount || ''}
            onValueChange={(value) => updateFormData('employeeCount', value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select employee count" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">1 (Just me)</SelectItem>
              <SelectItem value="2-10">2-10</SelectItem>
              <SelectItem value="11-50">11-50</SelectItem>
              <SelectItem value="51-200">51-200</SelectItem>
              <SelectItem value="201-1000">201-1000</SelectItem>
              <SelectItem value="1000+">1000+</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="md:col-span-2">
          <Label htmlFor="businessAddress">Business Address *</Label>
          <Input
            id="businessAddress"
            value={formData.businessAddress || ''}
            onChange={(e) => updateFormData('businessAddress', e.target.value)}
            className={errors.businessAddress ? 'border-red-500' : ''}
          />
          {errors.businessAddress && (
            <p className="text-sm text-red-500 mt-1">{errors.businessAddress}</p>
          )}
        </div>

        <div className="md:col-span-2">
          <Label htmlFor="businessDescription">Business Description</Label>
          <Textarea
            id="businessDescription"
            placeholder="Tell us what your business does..."
            value={formData.businessDescription || ''}
            onChange={(e) => updateFormData('businessDescription', e.target.value)}
            rows={3}
          />
        </div>
      </div>
    </div>
  )
}
