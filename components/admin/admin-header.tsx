"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Bell, Shield, LogOut } from "lucide-react"
import Image from "next/image"

interface AdminHeaderProps {
  adminUser: any
  onLogout: () => void
}

export function AdminHeader({ adminUser, onLogout }: AdminHeaderProps) {
  return (
    <header className="bg-white border-b sticky top-0 z-50">
      <div className="px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Image src="/cab5-logo.png" alt="CAB 5 Logo" width={50} height={50} className="object-contain" />
          <div>
            <h1 className="text-2xl font-bold text-foreground">CAB 5 Admin</h1>
            <p className="text-sm text-muted-foreground">Management Dashboard</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" className="gap-2 bg-transparent">
            <Bell className="h-4 w-4" />
            <Badge variant="destructive" className="ml-1">
              5
            </Badge>
          </Button>
          <div className="flex items-center gap-3 px-4 py-2 bg-gray-100 rounded-lg">
            <Shield className="h-5 w-5 text-yellow-600" />
            <div className="text-sm">
              <p className="font-semibold">{adminUser.email}</p>
              <p className="text-xs text-muted-foreground">Administrator</p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={onLogout} className="gap-2 bg-transparent">
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>
      </div>
    </header>
  )
}
