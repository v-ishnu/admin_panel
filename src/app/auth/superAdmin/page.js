'use client'

import LoginPage from '../../../components/ui/login'

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-300">
      <LoginPage
        title="Super Admin"
        subtitle="Sign in with an OTP sent to your email"
        emailPlaceholder="admin@tmsavera.com"
        redirect="select-company"
      />
    </main>
  )
}
