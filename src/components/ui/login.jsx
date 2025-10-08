'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/useAuthStore'
import Redirect from '../../app/auth/redirect/page'

export default function LoginPage({ companyId, title, subtitle, emailPlaceholder }) {
  const router = useRouter()

  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [otpSent, setOtpSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const setVerifyData = useAuthStore((state) => state.setVerifyData)

  // ==============================
  // SEND OTP HANDLER
  // ==============================
  async function handleSendOtp(e) {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const adminData = { email, companyId }
      const res = await fetch('http://localhost:4000/auth/generateOtp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(adminData),
      })

      const data = await res.json()
      console.log('Response:', data)

      if (res.ok) {
        setOtpSent(true)
        setMessage('OTP sent successfully! Check your email.')
      } else {
        setMessage(data.message || 'Failed to send OTP.')
      }
    } catch (err) {
      setMessage('Server error. Try again.', err)
    } finally {
      setLoading(false)
    }
  }

  // ==============================
  // VERIFY OTP HANDLER
  // ==============================
  async function handleVerifyOtp(e) {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const verifyData = { email, companyId, otp }
      const res = await fetch('http://localhost:4000/auth/verifyOtp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(verifyData),
        credentials: 'include', // ✅ very important
      })

      const data = await res.json()
      console.log('Verify response:', data)

      if (res.ok) {
        setMessage('✅ OTP verified successfully!')
        // You can redirect here if needed:
        setVerifyData(data)
        router.push('/auth/redirect')
      } else {
        setMessage(data.message || 'Invalid OTP.')
      }
    } catch (err) {
      setMessage('Server error. Try again.', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-300 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-8">
        {/* Logo / Icon */}
        <div className="flex justify-center mb-4">
          <div className="bg-indigo-600 p-3 rounded-full">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-xl font-semibold text-center">{title}</h1>
        <p className="text-gray-500 text-sm text-center mt-1">{subtitle}</p>

        {/* Form */}
        <form onSubmit={otpSent ? handleVerifyOtp : handleSendOtp} className="mt-6 space-y-4">
          {/* Email input */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              value={email}
              autoComplete="email"
              onChange={(e) => setEmail(e.target.value.toLowerCase())}
              placeholder={emailPlaceholder}
              required
              disabled={otpSent}
              className="mt-1 w-full rounded-md border-gray-300 text-black shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border disabled:bg-gray-100"
            />
          </div>

          {/* OTP input (shown only after OTP sent) */}
          {otpSent && (
            <div>
              <label className="block text-sm font-medium text-gray-700">Enter OTP</label>
              <input
                type="text"
                name="otp"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="Enter the OTP"
                required
                className="mt-1 w-full rounded-md border-gray-300 text-black shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
              />
            </div>
          )}

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full ${
              loading ? 'bg-indigo-400' : 'bg-indigo-600 hover:bg-indigo-700'
            } text-white py-2 rounded-md font-medium transition`}
          >
            {loading ? 'Please wait...' : otpSent ? 'Verify OTP' : 'Send OTP'}
          </button>

          {/* Message */}
          {message && <p className="text-sm text-center mt-2 text-gray-700">{message}</p>}
        </form>

        {/* Extra link */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Are you an Admin?{' '}
            <Link href={`/admin-login/${companyId}`} className="text-indigo-600 hover:underline">
              Log in here
            </Link>
          </p>
        </div>

        {/* Footer */}
        <p className="text-xs text-gray-400 mt-4 text-center">
          This is a protected login for super admins.
        </p>
      </div>
    </main>
  )
}
