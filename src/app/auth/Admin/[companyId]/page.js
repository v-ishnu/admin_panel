'use client'

import { useParams } from 'next/navigation'
import LoginPage from '../../../../components/ui/login'

export default function AdminLoginPage() {
  const { companyId } = useParams()

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-300">
      <LoginPage
        companyId={companyId}
        title="Admin Login"
        subtitle="Sign in with your company credentials"
        emailPlaceholder="admin@tmsavera.com"
      />
    </main>
  )
}
