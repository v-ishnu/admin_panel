'use client'

// import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import SelectCompany from '../components/ui/selectCompany'

export default function DashboardPage() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchDashboard() {
      try {
        const res = await fetch('http://localhost:4000/admin/dashboard')
        const data = await res.json()
      } catch (err) {
        console.error('Error fetching dashboard data:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchDashboard()
  }, [])

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-indigo-600 mx-auto mb-3"></div>
          <p className="text-gray-600 font-medium">Loading dashboard...</p>
        </div>

        <SelectCompany />
      </main>
    )
  }

  return <main></main>
}
