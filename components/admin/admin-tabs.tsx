"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, Car, Package, DollarSign, BarChart3, Settings, MapPin, TrendingUp } from "lucide-react"
import { OverviewTab } from "./tabs/overview-tab"
import { UsersTab } from "./tabs/users-tab"
import { DriversTab } from "./tabs/drivers-tab"
import { RidesTab } from "./tabs/rides-tab"
import { PackagesTab } from "./tabs/packages-tab"
import { PaymentsTab } from "./tabs/payments-tab"
import { AnalyticsTab } from "./tabs/analytics-tab"
import { SettingsTab } from "./tabs/settings-tab"

export function AdminTabs() {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
      <TabsList className="bg-white p-1 h-auto flex-wrap justify-start">
        <TabsTrigger value="overview" className="gap-2">
          <BarChart3 className="h-4 w-4" />
          Overview
        </TabsTrigger>
        <TabsTrigger value="users" className="gap-2">
          <Users className="h-4 w-4" />
          Users
        </TabsTrigger>
        <TabsTrigger value="drivers" className="gap-2">
          <Car className="h-4 w-4" />
          Drivers
        </TabsTrigger>
        <TabsTrigger value="rides" className="gap-2">
          <MapPin className="h-4 w-4" />
          Rides
        </TabsTrigger>
        <TabsTrigger value="packages" className="gap-2">
          <Package className="h-4 w-4" />
          Packages
        </TabsTrigger>
        <TabsTrigger value="payments" className="gap-2">
          <DollarSign className="h-4 w-4" />
          Payments
        </TabsTrigger>
        <TabsTrigger value="analytics" className="gap-2">
          <TrendingUp className="h-4 w-4" />
          Analytics
        </TabsTrigger>
        <TabsTrigger value="settings" className="gap-2">
          <Settings className="h-4 w-4" />
          Settings
        </TabsTrigger>
      </TabsList>

      <TabsContent value="overview">
        <OverviewTab />
      </TabsContent>
      <TabsContent value="users">
        <UsersTab />
      </TabsContent>
      <TabsContent value="drivers">
        <DriversTab />
      </TabsContent>
      <TabsContent value="rides">
        <RidesTab />
      </TabsContent>
      <TabsContent value="packages">
        <PackagesTab />
      </TabsContent>
      <TabsContent value="payments">
        <PaymentsTab />
      </TabsContent>
      <TabsContent value="analytics">
        <AnalyticsTab />
      </TabsContent>
      <TabsContent value="settings">
        <SettingsTab />
      </TabsContent>
    </Tabs>
  )
}
