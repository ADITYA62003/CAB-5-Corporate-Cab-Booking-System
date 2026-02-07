"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { AdminHeader } from "@/components/admin/admin-header"
import { AdminTabs } from "@/components/admin/admin-tabs"

export default function AdminDashboard() {
  const router = useRouter()
  const [adminUser, setAdminUser] = useState<any>(null)

  useEffect(() => {
    const user = localStorage.getItem("adminUser")
    if (!user) {
      router.push("/admin/login")
    } else {
      setAdminUser(JSON.parse(user))
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("adminUser")
    router.push("/admin/login")
  }

  if (!adminUser) return null

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminHeader adminUser={adminUser} onLogout={handleLogout} />
      <div className="p-6">
        <AdminTabs />
      </div>
    </div>
  )
}
