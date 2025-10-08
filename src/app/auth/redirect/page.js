'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/useAuthStore'

export default function RedirectPage() {
  const router = useRouter()
  const verifyData = useAuthStore((state) => state.verifyData)

  useEffect(() => {
    if (!verifyData) {
      // If no data, go back to login after a short delay
      const timer = setTimeout(() => {
        router.replace('/auth/login')
      }, 2000)
      return () => clearTimeout(timer)
    }

    async function checkCompanyAndRedirect() {
      try {
        // 🟢 Extract token either from verifyData or localStorage
        const token = localStorage.getItem('accessToken')
        console.log(token)

        // Save token to localStorage for later requests
        if (verifyData?.token) {
          localStorage.setItem('accessToken', verifyData.token)
        }

        // 🟢 Fetch user dashboard or company info
        const res = await fetch('http://localhost:4000/admin/dashboard', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
          credentials: 'include',
        })

        if (!res.ok) throw new Error('Failed to verify user')

        const data = await res.json()
        console.log('User info:', data)

        // 🟢 Extract companyId safely
        const companyId = data?.companyId || data?.data?.companyId

        if (companyId) {
          router.replace(`/dashboard/${companyId}`)
        } else {
          router.replace('/select-company')
        }
      } catch (err) {
        console.error('Redirection error:', err)
        // router.replace('/auth/superAdmin')
      }
    }

    checkCompanyAndRedirect()
  }, [verifyData, router])

  // 🟣 Loading UI (always visible while effect runs)
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="animate-spin h-10 w-10 border-2 border-indigo-600 border-t-transparent rounded-full mx-auto mb-4"></div>
        <p className="text-gray-600">{verifyData ? 'Redirecting...' : 'Preparing session...'}</p>
      </div>
    </main>
  )
}
