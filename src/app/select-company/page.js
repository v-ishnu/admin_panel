'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function SelectCompanyPage() {
  const [companyList, setCompanyList] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchCompanies() {
      try {
        const res = await fetch('https://tm-savera.onrender.com/auth/company/get-company', {
          cache: 'no-store',
        })
        const data = await res.json()
        setCompanyList(Array.isArray(data) ? data : data.data || [])
      } catch (err) {
        console.error('Error fetching companies:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchCompanies()
  }, [])

  const accessToken = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-indigo-600 mx-auto mb-3"></div>
          <p className="text-gray-600 font-medium">Loading companies...</p>
        </div>
      </main>
    )
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-start bg-gray-50 p-8">
      <div className="w-full max-w-5xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-2">Select a Company</h1>
          <p className="text-gray-600 text-base sm:text-lg">
            Manage your projects or access admin features.
          </p>
        </div>

        {/* Companies Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {companyList.length > 0 ? (
            companyList.map((company, index) => (
              <motion.div
                key={company._id || index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
                className="group relative flex flex-col items-center bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                {/* Company Logo */}
                <div className="w-24 h-24 mb-4 rounded-full overflow-hidden border border-gray-200">
                  <Image
                    src={company.image || '/vercel.svg'}
                    alt={company.companyName || 'Company Logo'}
                    width={96}
                    height={96}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Company Name */}
                <h2 className="text-xl font-medium text-gray-900 mb-2 text-center">
                  {company.companyName || company.title}
                </h2>

                {/* Links */}
                <div className="flex flex-col gap-2 w-full">
                  {accessToken ? (
                    // ✅ Super Admin already logged in → Manage company
                    <Link
                      href={`/dashboard/${company.id || company._id}`}
                      className="text-center text-indigo-600 hover:text-indigo-800 text-sm font-medium transition-colors duration-200"
                    >
                      Manage Portfolio
                    </Link>
                  ) : (
                    // ✅ Admin before login → Go to login page for that company
                    <Link
                      href={`/auth/Admin/${company.id || company._id}`}
                      className="text-center text-indigo-600 hover:text-indigo-800 text-sm font-medium transition-colors duration-200"
                    >
                      Admin Login
                    </Link>
                  )}
                </div>
              </motion.div>
            ))
          ) : (
            <p className="text-gray-500 text-center w-full text-base">No companies found.</p>
          )}
        </div>

        {/* Super Admin Login */}
        <p className="text-center text-sm text-gray-500 mt-12">
          Super Admin?{' '}
          <Link
            href={`/auth/superAdmin`}
            className="text-indigo-600 hover:text-indigo-800 font-medium transition-colors duration-200"
          >
            Log in here
          </Link>
        </p>
      </div>
    </main>
  )
}
