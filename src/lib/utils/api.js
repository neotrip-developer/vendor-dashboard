export const submitSignupData = async (formData) => {
    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          mobile: formData.mobile,
          password: formData.password,
          businessName: formData.businessName,
          businessType: formData.businessType,
          industry: formData.industry,
          employeeCount: formData.employeeCount,
          businessAddress: formData.businessAddress,
          businessDescription: formData.businessDescription,
          marketingEmails: formData.marketingEmails,
        }),
      })
  
      if (!response.ok) {
        throw new Error('Signup failed')
      }
  
      return await response.json()
    } catch (error) {
      console.error('API Error:', error)
      throw error
    }
  }
  
  export const sendOTP = async (mobile) => {
    try {
      const response = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ mobile }),
      })
  
      if (!response.ok) {
        throw new Error('Failed to send OTP')
      }
  
      return await response.json()
    } catch (error) {
      console.error('OTP API Error:', error)
      throw error
    }
  }
  
  export const verifyOTP = async (mobile, otp) => {
    try {
      const response = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ mobile, otp }),
      })
  
      if (!response.ok) {
        throw new Error('OTP verification failed')
      }
  
      return await response.json()
    } catch (error) {
      console.error('OTP Verification Error:', error)
      throw error
    }
  }
  