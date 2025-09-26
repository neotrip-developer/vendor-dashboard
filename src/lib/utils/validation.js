export const validateStep = async (step, formData) => {
    const errors = {}
  
    switch (step) {
      case 1: // Mobile Step
        if (!formData.mobile) {
          errors.mobile = 'Mobile number is required'
        } else if (!/^\+?[\d\s\-()]{10,}$/.test(formData.mobile)) {
          errors.mobile = 'Please enter a valid mobile number'
        }
        break
  
      case 2: // OTP Step
        if (!formData.otp) {
          errors.otp = 'OTP is required'
        } else if (formData.otp.length !== 6) {
          errors.otp = 'OTP must be 6 digits'
        } else if (!/^\d{6}$/.test(formData.otp)) {
          errors.otp = 'OTP must contain only numbers'
        }
        break
  
      case 3: // Password Step
        if (!formData.password) {
          errors.password = 'Password is required'
        } else {
          const passwordValidation = validatePassword(formData.password)
          if (!passwordValidation.isValid) {
            errors.password = passwordValidation.message
          }
        }
  
        if (!formData.confirmPassword) {
          errors.confirmPassword = 'Please confirm your password'
        } else if (formData.password !== formData.confirmPassword) {
          errors.confirmPassword = 'Passwords do not match'
        }
        break
  
      case 4: // Business Details Step
        if (!formData.businessName) {
          errors.businessName = 'Business name is required'
        }
        if (!formData.businessType) {
          errors.businessType = 'Business type is required'
        }
        if (!formData.industry) {
          errors.industry = 'Industry is required'
        }
        if (!formData.businessAddress) {
          errors.businessAddress = 'Business address is required'
        }
        break
  
      case 5: // Terms Step
        if (!formData.acceptTerms) {
          errors.acceptTerms = 'You must accept the Terms of Service'
        }
        if (!formData.acceptPrivacy) {
          errors.acceptPrivacy = 'You must accept the Privacy Policy'
        }
        break
  
      case 6: // Preview Step - No validation needed
        break
  
      default:
        break
    }
  
    return errors
  }
  
  export const validatePassword = (password) => {
    const requirements = [
      { test: (pwd) => pwd.length >= 8, message: 'Password must be at least 8 characters long' },
      { test: (pwd) => /[A-Z]/.test(pwd), message: 'Password must contain at least one uppercase letter' },
      { test: (pwd) => /[a-z]/.test(pwd), message: 'Password must contain at least one lowercase letter' },
      { test: (pwd) => /\d/.test(pwd), message: 'Password must contain at least one number' },
      { test: (pwd) => /[!@#$%^&*(),.?":{}|<>]/.test(pwd), message: 'Password must contain at least one special character' },
    ]
  
    for (const requirement of requirements) {
      if (!requirement.test(password)) {
        return { isValid: false, message: requirement.message }
      }
    }
  
    return { isValid: true, message: '' }
  }
  