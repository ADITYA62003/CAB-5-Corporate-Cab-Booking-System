"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Car, CreditCard, Download, LogOut, User, Clock, Package } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface Customer {
  id: string
  name: string
  email: string
  phone: string
  joinedDate: string
}

interface Ride {
  trackingCode: string
  serviceType: "ride" | "delivery"
  pickupLocation: string
  dropoffLocation: string
  rideDate: string
  rideTime: string
  vehicleType: string
  paymentMethod: string
  status: string
  fare: string
  timestamp: string
}

export default function CustomerDashboard() {
  const router = useRouter()
  const [customer, setCustomer] = useState<Customer | null>(null)
  const [rideHistory, setRideHistory] = useState<Ride[]>([])

  useEffect(() => {
    const customerData = localStorage.getItem("cab5_current_customer")
    if (!customerData) {
      router.push("/customer/login")
      return
    }

    const parsedCustomer = JSON.parse(customerData)
    setCustomer(parsedCustomer)

    // Load ride history from localStorage
    const ridesData = localStorage.getItem(`cab5_rides_${parsedCustomer.id}`)
    if (ridesData) {
      setRideHistory(JSON.parse(ridesData))
    } else {
      // Generate sample ride history for demo
      const sampleRides: Ride[] = [
        {
          trackingCode: "1234",
          serviceType: "ride",
          pickupLocation: "123 Main St, Downtown",
          dropoffLocation: "456 Park Ave, Uptown",
          rideDate: "2025-01-15",
          rideTime: "14:30",
          vehicleType: "Standard Taxi",
          paymentMethod: "UPI",
          status: "Completed",
          fare: "Rs 180",
          timestamp: "2025-01-15T14:30:00",
        },
        {
          trackingCode: "5678",
          serviceType: "delivery",
          pickupLocation: "789 Business Center",
          dropoffLocation: "321 Residential Area",
          rideDate: "2025-01-10",
          rideTime: "10:00",
          vehicleType: "delivery-vehicle",
          paymentMethod: "Cash",
          status: "Completed",
          fare: "Rs 120",
          timestamp: "2025-01-10T10:00:00",
        },
        {
          trackingCode: "9012",
          serviceType: "ride",
          pickupLocation: "Airport Terminal 2",
          dropoffLocation: "Hotel Grand Plaza",
          rideDate: "2025-01-05",
          rideTime: "18:45",
          vehicleType: "Premium Car",
          paymentMethod: "Card",
          status: "Completed",
          fare: "Rs 450",
          timestamp: "2025-01-05T18:45:00",
        },
      ]
      setRideHistory(sampleRides)
      localStorage.setItem(`cab5_rides_${parsedCustomer.id}`, JSON.stringify(sampleRides))
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("cab5_current_customer")
    router.push("/")
  }

  const calculateTotalSpent = () => {
    return rideHistory.reduce((total, ride) => {
      const amount = Number.parseInt(ride.fare.replace("Rs ", ""))
      return total + amount
    }, 0)
  }

  if (!customer) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-yellow-50">
      {/* Header */}
      <header className="border-b bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/cab5-logo.png" alt="CAB 5 Logo" width={50} height={50} className="object-contain" />
            <div>
              <h1 className="text-xl font-bold text-foreground">CAB 5</h1>
              <p className="text-xs text-muted-foreground">Customer Dashboard</p>
            </div>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/book">
              <Button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold">Book a Ride</Button>
            </Link>
            <Button variant="outline" onClick={handleLogout} className="flex items-center gap-2 bg-transparent">
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-2xl p-8 text-black shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold mb-2">Welcome back, {customer.name}!</h2>
                <p className="text-lg opacity-90">Ready for your next journey?</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
                <User className="h-12 w-12" />
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="border-2 hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Rides</p>
                  <p className="text-3xl font-bold text-foreground">{rideHistory.length}</p>
                </div>
                <div className="bg-blue-100 p-3 rounded-full">
                  <Car className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Spent</p>
                  <p className="text-3xl font-bold text-foreground">Rs {calculateTotalSpent()}</p>
                </div>
                <div className="bg-green-100 p-3 rounded-full">
                  <CreditCard className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Member Since</p>
                  <p className="text-xl font-bold text-foreground">
                    {new Date(customer.joinedDate).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
                  </p>
                </div>
                <div className="bg-purple-100 p-3 rounded-full">
                  <Calendar className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Ride History */}
        <Card className="shadow-lg">
          <CardHeader className="bg-gradient-to-r from-gray-50 to-gray-100">
            <CardTitle className="text-2xl flex items-center gap-2">
              <Clock className="h-6 w-6 text-yellow-600" />
              Ride History
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            {rideHistory.length === 0 ? (
              <div className="text-center py-12">
                <Car className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <p className="text-lg text-muted-foreground mb-4">No rides yet</p>
                <Link href="/book">
                  <Button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold">
                    Book Your First Ride
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {rideHistory.map((ride) => (
                  <div
                    key={ride.trackingCode}
                    className="border-2 rounded-lg p-6 hover:border-yellow-500 transition-colors bg-white"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="bg-yellow-100 p-3 rounded-full">
                          {ride.serviceType === "ride" ? (
                            <Car className="h-5 w-5 text-yellow-600" />
                          ) : (
                            <Package className="h-5 w-5 text-yellow-600" />
                          )}
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-lg">
                              {ride.serviceType === "ride" ? "Cab Ride" : "Package Delivery"}
                            </h3>
                            <Badge variant="secondary" className="bg-green-100 text-green-700">
                              {ride.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">Tracking Code: #{ride.trackingCode}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-yellow-600">{ride.fare}</p>
                        <p className="text-xs text-muted-foreground">{ride.paymentMethod}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="flex items-start gap-2">
                        <MapPin className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Pickup</p>
                          <p className="text-sm font-medium">{ride.pickupLocation}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <MapPin className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Dropoff</p>
                          <p className="text-sm font-medium">{ride.dropoffLocation}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {new Date(ride.timestamp).toLocaleDateString()}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {ride.rideTime}
                        </div>
                        {ride.serviceType === "ride" && (
                          <div className="flex items-center gap-1">
                            <Car className="h-4 w-4" />
                            {ride.vehicleType}
                          </div>
                        )}
                      </div>
                      <Button variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
                        <Download className="h-4 w-4" />
                        Receipt
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
