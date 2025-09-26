import SignupForm from '@/components/forms/signup/SignupForm'

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl">
        <SignupForm />
      </div>
    </div>
  )
}
