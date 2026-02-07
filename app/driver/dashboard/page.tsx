"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  LogOut,
  Car,
  Clock,
  DollarSign,
  MapPin,
  TrendingUp,
  Star,
  Calendar,
  Activity,
  Plus,
  Trash2,
  Package,
  Bell,
  AlertTriangle,
  Trophy,
  Flame,
  MessageSquare,
  MapPinned,
  Zap,
  BarChart3,
  PieChart,
  Shield,
} from "lucide-react"
import Image from "next/image"

interface Vehicle {
  id: string
  type: string
  plateNumber: string
  model: string
  availability: "available" | "in-use" | "maintenance"
  conditionStatus: "excellent" | "good" | "fair" | "needs-repair"
  insuranceExpiry: string
}

export default function DriverDashboard() {
  const router = useRouter()
  const [driverName, setDriverName] = useState("")
  const [loading, setLoading] = useState(true)
  const [isOnline, setIsOnline] = useState(false)
  const [acceptDeliveries, setAcceptDeliveries] = useState(false)
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [isAddVehicleOpen, setIsAddVehicleOpen] = useState(false)
  const [newVehicle, setNewVehicle] = useState<Omit<Vehicle, "id">>({
    type: "",
    plateNumber: "",
    model: "",
    availability: "available",
    conditionStatus: "excellent",
    insuranceExpiry: "",
  })

  const [notifications, setNotifications] = useState([
    { id: 1, type: "ride", message: "New ride request from Downtown", time: "2 min ago", unread: true },
    { id: 2, type: "maintenance", message: "Vehicle ABC-1234 insurance expires in 15 days", time: "1 hour ago", unread: true },
    { id: 3, type: "shift", message: "Your shift starts in 30 minutes", time: "2 hours ago", unread: false },
  ])

  const [badges, setBadges] = useState([
    { id: 1, name: "10 Rides Streak", icon: "🔥", earned: true },
    { id: 2, name: "5-Star Rating", icon: "⭐", earned: true },
    { id: 3, name: "Early Bird", icon: "🌅", earned: false },
    { id: 4, name: "Night Owl", icon: "🦉", earned: true },
  ])

  const earningsData = [
    { day: "Mon", earnings: 2100 },
    { day: "Tue", earnings: 2450 },
    { day: "Wed", earnings: 1980 },
    { day: "Thu", earnings: 2650 },
    { day: "Fri", earnings: 3100 },
    { day: "Sat", earnings: 3450 },
    { day: "Sun", earnings: 2890 },
  ]

  const peakHoursData = [
    { hour: "6-9 AM", rides: 15 },
    { hour: "9-12 PM", rides: 8 },
    { hour: "12-3 PM", rides: 12 },
    { hour: "3-6 PM", rides: 10 },
    { hour: "6-9 PM", rides: 18 },
    { hour: "9-12 AM", rides: 6 },
  ]

  const rideTypeData = [
    { name: "City Rides", value: 65, color: "#3b82f6" },
    { name: "Airport", value: 20, color: "#8b5cf6" },
    { name: "Package", value: 15, color: "#f59e0b" },
  ]

  const leaderboardData = [
    { rank: 1, name: "Rajesh Kumar", rides: 156, earnings: 45200 },
    { rank: 2, name: "Amit Singh", rides: 142, earnings: 42100 },
    { rank: 3, name: driverName, rides: 138, earnings: 41500, isCurrentUser: true },
    { rank: 4, name: "Priya Sharma", rides: 135, earnings: 40800 },
    { rank: 5, name: "Vikram Patel", rides: 128, earnings: 38900 },
  ]

  useEffect(() => {
    // Check if driver is logged in
    const currentDriver = localStorage.getItem("cab5_current_driver")
    if (!currentDriver) {
      router.push("/driver/login")
      return
    }

    const driver = JSON.parse(currentDriver)
    setDriverName(driver.name)

    const savedOnlineStatus = localStorage.getItem("cab5_driver_online")
    setIsOnline(savedOnlineStatus === "true")

    const savedDeliveryPref = localStorage.getItem("cab5_driver_accept_deliveries")
    setAcceptDeliveries(savedDeliveryPref === "true")

    const savedVehicles = localStorage.getItem("cab5_driver_vehicles")
    if (savedVehicles) {
      setVehicles(JSON.parse(savedVehicles))
    }

    setLoading(false)
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("cab5_current_driver")
    router.push("/driver/login")
  }

  const toggleOnlineStatus = () => {
    const newStatus = !isOnline
    setIsOnline(newStatus)
    localStorage.setItem("cab5_driver_online", String(newStatus))
  }

  const toggleDeliveryAcceptance = () => {
    const newStatus = !acceptDeliveries
    setAcceptDeliveries(newStatus)
    localStorage.setItem("cab5_driver_accept_deliveries", String(newStatus))
  }

  const handleAddVehicle = () => {
    if (!newVehicle.type || !newVehicle.plateNumber || !newVehicle.model || !newVehicle.insuranceExpiry) {
      alert("Please fill in all required fields")
      return
    }

    const vehicle: Vehicle = {
      ...newVehicle,
      id: Date.now().toString(),
    }

    const updatedVehicles = [...vehicles, vehicle]
    setVehicles(updatedVehicles)
    localStorage.setItem("cab5_driver_vehicles", JSON.stringify(updatedVehicles))

    // Reset form
    setNewVehicle({
      type: "",
      plateNumber: "",
      model: "",
      availability: "available",
      conditionStatus: "excellent",
      insuranceExpiry: "",
    })
    setIsAddVehicleOpen(false)
  }

  const handleRemoveVehicle = (id: string) => {
    const updatedVehicles = vehicles.filter((v) => v.id !== id)
    setVehicles(updatedVehicles)
    localStorage.setItem("cab5_driver_vehicles", JSON.stringify(updatedVehicles))
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-muted-foreground font-medium">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  const getAvailabilityColor = (status: string) => {
    switch (status) {
      case "available":
        return "bg-green-100 text-green-700 hover:bg-green-100"
      case "in-use":
        return "bg-blue-100 text-blue-700 hover:bg-blue-100"
      case "maintenance":
        return "bg-red-100 text-red-700 hover:bg-red-100"
      default:
        return "bg-gray-100 text-gray-700 hover:bg-gray-100"
    }
  }

  const getConditionColor = (status: string) => {
    switch (status) {
      case "excellent":
        return "bg-green-100 text-green-700 hover:bg-green-100"
      case "good":
        return "bg-blue-100 text-blue-700 hover:bg-blue-100"
      case "fair":
        return "bg-yellow-100 text-yellow-700 hover:bg-yellow-100"
      case "needs-repair":
        return "bg-red-100 text-red-700 hover:bg-red-100"
      default:
        return "bg-gray-100 text-gray-700 hover:bg-gray-100"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur-lg shadow-sm">
        <div className="container mx-auto px-4 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Image src="/cab5-logo.png" alt="CAB 5 Logo" width={50} height={50} className="object-contain" />
                <div
                  className={`absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-white ${isOnline ? "bg-green-500" : "bg-gray-400"}`}
                />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">CAB 5 Driver</h1>
                <p className="text-sm text-muted-foreground">Dashboard Portal</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="icon" className="relative bg-transparent">
                    <Bell className="h-5 w-5" />
                    {notifications.filter((n) => n.unread).length > 0 && (
                      <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                        {notifications.filter((n) => n.unread).length}
                      </span>
                    )}
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Notifications</DialogTitle>
                    <DialogDescription>Stay updated with your latest alerts</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className={`p-3 rounded-lg border ${notif.unread ? "bg-yellow-50 border-yellow-200" : "bg-slate-50"}`}
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className={`h-8 w-8 rounded-full flex items-center justify-center ${
                              notif.type === "ride"
                                ? "bg-blue-100"
                                : notif.type === "maintenance"
                                  ? "bg-orange-100"
                                  : "bg-purple-100"
                            }`}
                          >
                            {notif.type === "ride" ? (
                              <Car className="h-4 w-4 text-blue-600" />
                            ) : notif.type === "maintenance" ? (
                              <AlertTriangle className="h-4 w-4 text-orange-600" />
                            ) : (
                              <Clock className="h-4 w-4 text-purple-600" />
                            )}
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium">{notif.message}</p>
                            <p className="text-xs text-muted-foreground mt-1">{notif.time}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </DialogContent>
              </Dialog>
              <Button
                variant="outline"
                onClick={handleLogout}
                className="flex items-center gap-2 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors bg-transparent"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 lg:px-8 py-8 space-y-8">
        <div className="relative overflow-hidden bg-gradient-to-br from-yellow-400 via-yellow-500 to-amber-500 rounded-2xl p-8 lg:p-10 shadow-xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full translate-y-24 -translate-x-24" />

          <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <Avatar className="h-20 w-20 bg-white text-yellow-600 shadow-lg ring-4 ring-white/50">
              <AvatarFallback className="text-2xl font-bold">{getInitials(driverName)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-3xl lg:text-4xl font-bold text-white">Welcome back, {driverName}!</h2>
                <Badge className="bg-white/20 text-white border-white/30 backdrop-blur-sm hidden sm:inline-flex">
                  <Star className="h-3 w-3 mr-1 fill-white" />
                  4.8
                </Badge>
              </div>
              <p className="text-yellow-50 text-lg">Ready to hit the road? Your shift awaits.</p>
            </div>
            <div className="flex flex-col gap-2">
              <Button
                size="lg"
                onClick={toggleOnlineStatus}
                className={`font-semibold shadow-lg hover:shadow-xl transition-all ${
                  isOnline ? "bg-red-500 hover:bg-red-600 text-white" : "bg-white text-yellow-600 hover:bg-yellow-50"
                }`}
              >
                <Activity className="h-5 w-5 mr-2" />
                {isOnline ? "Go Offline" : "Go Online"}
              </Button>
              <Button
                size="lg"
                onClick={toggleDeliveryAcceptance}
                variant="outline"
                className={`font-semibold shadow-lg hover:shadow-xl transition-all ${
                  acceptDeliveries
                    ? "bg-blue-500 hover:bg-blue-600 text-white border-blue-600"
                    : "bg-white text-blue-600 hover:bg-blue-50 border-blue-300"
                }`}
              >
                <Package className="h-5 w-5 mr-2" />
                {acceptDeliveries ? "Accepting Deliveries" : "Deliveries Off"}
              </Button>
            </div>
          </div>
        </div>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-50 to-pink-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-purple-600" />
              Your Achievements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {badges.map((badge) => (
                <div
                  key={badge.id}
                  className={`p-4 rounded-xl text-center transition-all ${
                    badge.earned
                      ? "bg-white shadow-md hover:shadow-lg"
                      : "bg-slate-100 opacity-50"
                  }`}
                >
                  <div className="text-4xl mb-2">{badge.icon}</div>
                  <p className="text-sm font-semibold">{badge.name}</p>
                  {badge.earned && <Badge className="mt-2 bg-green-100 text-green-700 hover:bg-green-100">Earned</Badge>}
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-white rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Daily Streak</span>
                <div className="flex items-center gap-1">
                  <Flame className="h-5 w-5 text-orange-500" />
                  <span className="text-xl font-bold">7 Days</span>
                </div>
              </div>
              <Progress value={70} className="h-2" />
              <p className="text-xs text-muted-foreground mt-2">Complete 3 more days to unlock "Week Warrior" badge!</p>
            </div>
          </CardContent>
        </Card>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-br from-white to-blue-50">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-semibold text-slate-600">Today's Rides</CardTitle>
              <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                <Car className="h-5 w-5 text-blue-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">12</div>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="h-3 w-3 text-green-600" />
                <p className="text-xs text-green-600 font-medium">+2 from yesterday</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-br from-white to-purple-50">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-semibold text-slate-600">Hours Online</CardTitle>
              <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                <Clock className="h-5 w-5 text-purple-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">6.5</div>
              <p className="text-xs text-slate-500 font-medium mt-2">Out of 8 hours shift</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-br from-white to-green-50">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-semibold text-slate-600">Today's Earnings</CardTitle>
              <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                <DollarSign className="h-5 w-5 text-green-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">Rs 2,450</div>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="h-3 w-3 text-green-600" />
                <p className="text-xs text-green-600 font-medium">+Rs 450 from yesterday</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-br from-white to-orange-50">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-semibold text-slate-600">Distance Covered</CardTitle>
              <div className="h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center">
                <MapPin className="h-5 w-5 text-orange-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">140 km</div>
              <p className="text-xs text-slate-500 font-medium mt-2">Total distance today</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5 h-auto">
            <TabsTrigger value="overview" className="gap-2">
              <BarChart3 className="h-4 w-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="earnings" className="gap-2">
              <DollarSign className="h-4 w-4" />
              Earnings
            </TabsTrigger>
            <TabsTrigger value="analytics" className="gap-2">
              <PieChart className="h-4 w-4" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="leaderboard" className="gap-2">
              <Trophy className="h-4 w-4" />
              Leaderboard
            </TabsTrigger>
            <TabsTrigger value="support" className="gap-2">
              <MessageSquare className="h-4 w-4" />
              Support
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-6">
              <Card className="border-0 shadow-lg lg:col-span-2">
                <CardHeader className="border-b bg-slate-50/50">
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <Zap className="h-5 w-5 text-yellow-600" />
                    Quick Actions
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Button
                      size="lg"
                      className="bg-red-500 hover:bg-red-600 text-white font-semibold shadow-md hover:shadow-lg transition-all h-auto py-4"
                    >
                      <Shield className="h-5 w-5 mr-2" />
                      <div className="text-left">
                        <div>SOS Emergency</div>
                        <div className="text-xs font-normal opacity-80">Quick help access</div>
                      </div>
                    </Button>
                    <Button
                      size="lg"
                      className="bg-blue-500 hover:bg-blue-600 text-white font-semibold shadow-md hover:shadow-lg transition-all h-auto py-4"
                      onClick={() => window.open("https://maps.google.com", "_blank")}
                    >
                      <MapPinned className="h-5 w-5 mr-2" />
                      <div className="text-left">
                        <div>Open Navigation</div>
                        <div className="text-xs font-normal opacity-80">Google Maps</div>
                      </div>
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      className="border-2 hover:bg-slate-50 font-semibold h-auto py-4 bg-transparent"
                    >
                      <Calendar className="h-5 w-5 mr-2" />
                      <div className="text-left">
                        <div>Ride History</div>
                        <div className="text-xs font-normal opacity-70">View past trips</div>
                      </div>
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      className="border-2 hover:bg-slate-50 font-semibold h-auto py-4 bg-transparent"
                    >
                      <Star className="h-5 w-5 mr-2" />
                      <div className="text-left">
                        <div>My Ratings</div>
                        <div className="text-xs font-normal opacity-70">Customer feedback</div>
                      </div>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader className="border-b bg-slate-50/50">
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <Star className="h-5 w-5 text-yellow-600" />
                    Driver Profile
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div className="flex justify-between items-center py-3 border-b">
                    <span className="text-slate-600 font-medium">Status</span>
                    <Badge
                      className={
                        isOnline
                          ? "bg-green-100 text-green-700 hover:bg-green-100"
                          : "bg-slate-200 text-slate-700 hover:bg-slate-200"
                      }
                    >
                      {isOnline ? "Online" : "Offline"}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b">
                    <span className="text-slate-600 font-medium">Rating</span>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                      <span className="font-bold text-slate-900">4.8</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b">
                    <span className="text-slate-600 font-medium">Completion Rate</span>
                    <span className="font-bold text-green-600">96%</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b">
                    <span className="text-slate-600 font-medium">Cancel Rate</span>
                    <span className="font-bold text-slate-900">4%</span>
                  </div>
                  <div className="flex justify-between items-center py-3">
                    <span className="text-slate-600 font-medium">Total Rides</span>
                    <span className="font-bold text-slate-900">1,247</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-0 shadow-lg">
              <CardHeader className="border-b bg-slate-50/50">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <Car className="h-5 w-5 text-yellow-600" />
                    Vehicle Management
                  </CardTitle>
                  <Dialog open={isAddVehicleOpen} onOpenChange={setIsAddVehicleOpen}>
                    <DialogTrigger asChild>
                      <Button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Vehicle
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[500px]">
                      <DialogHeader>
                        <DialogTitle>Add New Vehicle</DialogTitle>
                        <DialogDescription>Enter the details of your vehicle below.</DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                          <Label htmlFor="type">Vehicle Type *</Label>
                          <Select
                            value={newVehicle.type}
                            onValueChange={(value) => setNewVehicle({ ...newVehicle, type: value })}
                          >
                            <SelectTrigger id="type">
                              <SelectValue placeholder="Select vehicle type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="sedan">Sedan</SelectItem>
                              <SelectItem value="suv">SUV</SelectItem>
                              <SelectItem value="hatchback">Hatchback</SelectItem>
                              <SelectItem value="van">Van</SelectItem>
                              <SelectItem value="luxury">Luxury</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="plateNumber">Plate Number *</Label>
                          <Input
                            id="plateNumber"
                            placeholder="e.g., ABC-1234"
                            value={newVehicle.plateNumber}
                            onChange={(e) => setNewVehicle({ ...newVehicle, plateNumber: e.target.value })}
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="model">Model *</Label>
                          <Input
                            id="model"
                            placeholder="e.g., Toyota Camry 2022"
                            value={newVehicle.model}
                            onChange={(e) => setNewVehicle({ ...newVehicle, model: e.target.value })}
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="availability">Availability</Label>
                          <Select
                            value={newVehicle.availability}
                            onValueChange={(value: any) => setNewVehicle({ ...newVehicle, availability: value })}
                          >
                            <SelectTrigger id="availability">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="available">Available</SelectItem>
                              <SelectItem value="in-use">In Use</SelectItem>
                              <SelectItem value="maintenance">Maintenance</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="conditionStatus">Condition Status</Label>
                          <Select
                            value={newVehicle.conditionStatus}
                            onValueChange={(value: any) => setNewVehicle({ ...newVehicle, conditionStatus: value })}
                          >
                            <SelectTrigger id="conditionStatus">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="excellent">Excellent</SelectItem>
                              <SelectItem value="good">Good</SelectItem>
                              <SelectItem value="fair">Fair</SelectItem>
                              <SelectItem value="needs-repair">Needs Repair</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="insuranceExpiry">Insurance Expiry Date *</Label>
                          <Input
                            id="insuranceExpiry"
                            type="date"
                            value={newVehicle.insuranceExpiry}
                            onChange={(e) => setNewVehicle({ ...newVehicle, insuranceExpiry: e.target.value })}
                          />
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setIsAddVehicleOpen(false)} className="bg-transparent">
                          Cancel
                        </Button>
                        <Button onClick={handleAddVehicle} className="bg-yellow-500 hover:bg-yellow-600 text-black">
                          Add Vehicle
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                {vehicles.length === 0 ? (
                  <div className="text-center py-12">
                    <Car className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-500 font-medium mb-2">No vehicles added yet</p>
                    <p className="text-sm text-slate-400">Add your first vehicle to get started</p>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 gap-4">
                    {vehicles.map((vehicle) => (
                      <Card key={vehicle.id} className="border-2 hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <div className="h-12 w-12 rounded-full bg-yellow-100 flex items-center justify-center">
                                <Car className="h-6 w-6 text-yellow-600" />
                              </div>
                              <div>
                                <h4 className="font-semibold text-lg">{vehicle.model}</h4>
                                <p className="text-sm text-slate-500">{vehicle.plateNumber}</p>
                              </div>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleRemoveVehicle(vehicle.id)}
                              className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-slate-600">Type:</span>
                              <span className="font-medium capitalize">{vehicle.type}</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-slate-600">Availability:</span>
                              <Badge className={getAvailabilityColor(vehicle.availability)}>{vehicle.availability}</Badge>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-slate-600">Condition:</span>
                              <Badge className={getConditionColor(vehicle.conditionStatus)}>
                                {vehicle.conditionStatus}
                              </Badge>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-slate-600">Insurance Expiry:</span>
                              <span className="font-medium">{new Date(vehicle.insuranceExpiry).toLocaleDateString()}</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="earnings" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-6">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-lg">Weekly Earnings</CardTitle>
                  <CardDescription>Rs 18,620 this week</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-green-600 mb-4">
                    <TrendingUp className="h-4 w-4" />
                    <span className="text-sm font-medium">+12% from last week</span>
                  </div>

                  {/* Example quick stats */}
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600">This Week</span>
                      <span className="font-medium">Rs 18,620</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600">Last Week</span>
                      <span className="font-medium text-slate-500">Rs 16,500</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Placeholder cards for layout */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-lg">Daily Trend</CardTitle>
                  <CardDescription>Check your daily earnings</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-40 flex items-center justify-center text-sm text-slate-400">
                    (Chart placeholder)
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-lg">Peak Hours</CardTitle>
                  <CardDescription>Best hours for rides</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    {peakHoursData.map((p) => (
                      <div key={p.hour} className="flex justify-between">
                        <span>{p.hour}</span>
                        <span className="font-medium">{p.rides} rides</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Analytics</CardTitle>
                <CardDescription>Summary of ride types and performance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-40 flex items-center justify-center text-sm text-slate-400">(Analytics charts placeholder)</div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="leaderboard" className="space-y-6">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Leaderboard</CardTitle>
                <CardDescription>Top drivers</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {leaderboardData.map((person) => (
                    <div key={person.rank} className={`flex justify-between items-center p-2 rounded ${person.isCurrentUser ? "bg-yellow-50" : ""}`}>
                      <div>
                        <div className="text-sm font-semibold">#{person.rank} {person.name}</div>
                        <div className="text-xs text-slate-500">{person.rides} rides</div>
                      </div>
                      <div className="font-bold">Rs {person.earnings}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="support" className="space-y-6">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Support</CardTitle>
                <CardDescription>Contact support or raise a ticket</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-sm text-slate-600">If you need help, reach us at <strong>support@cab5.example</strong> or use the chat below.</p>
                  <Button variant="outline">Open Support Chat</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

      </main>
    </div>
  )
}

                      