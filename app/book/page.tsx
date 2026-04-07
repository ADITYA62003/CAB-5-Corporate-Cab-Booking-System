"use client"

import type React from "react"
import { FareEstimator } from "@/components/fare-estimator"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MapPin, Navigation, Phone, ArrowLeft, Calendar, Car, Users, CreditCard, Package } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { useBooking } from "@/contexts/BookingContext"

export default function BookingPage() {
  const router = useRouter()
  const { pickup: pickupLocation, setPickup: setPickupLocation, dropoff: dropoffLocation, setDropoff: setDropoffLocation } = useBooking()
  const [serviceType, setServiceType] = useState<"ride" | "delivery">("ride")
  const [rideDate, setRideDate] = useState("")
  const [rideTime, setRideTime] = useState("")
  const [vehicleType, setVehicleType] = useState("")
  const [passengers, setPassengers] = useState("")
  const [phoneNumber, setPhoneNumber] = useState("")
  const [paymentMethod, setPaymentMethod] = useState("")
  const [specialRequests, setSpecialRequests] = useState("")

  const [packageSize, setPackageSize] = useState("")
  const [packageWeight, setPackageWeight] = useState("")
  const [packageType, setPackageType] = useState("")
  const [receiverName, setReceiverName] = useState("")
  const [receiverPhone, setReceiverPhone] = useState("")
  const [packageDescription, setPackageDescription] = useState("")

  const vehicleTypes = [
    {
      id: "auto",
      name: "Auto Rickshaw",
      price: "₹50-80", // Updated pricing to Indian Rupees
      icon: "🛺",
      description: "3-wheeler, budget-friendly",
    },
    {
      id: "standard",
      name: "Standard Taxi",
      price: "₹120-180", // Updated pricing to Indian Rupees
      icon: "🚗",
      description: "Comfortable sedan, 4 seats",
    },
    {
      id: "premium",
      name: "Premium Car",
      price: "₹250-350", // Updated pricing to Indian Rupees
      icon: "🚙",
      description: "Luxury vehicle, premium comfort",
    },
    {
      id: "suv",
      name: "SUV",
      price: "₹300-450", // Updated pricing to Indian Rupees
      icon: "🚐",
      description: "Large SUV, 6-7 seats",
    },
    {
      id: "van",
      name: "Mini Van",
      price: "₹400-550", // Updated pricing to Indian Rupees
      icon: "🚌",
      description: "Group travel, 8+ seats",
    },
    {
      id: "accessible",
      name: "Wheelchair Accessible",
      price: "₹180-280", // Updated pricing to Indian Rupees
      icon: "♿",
      description: "Specially equipped vehicle",
    },
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const bookingData = {
      serviceType,
      pickupLocation,
      dropoffLocation,
      rideDate,
      rideTime,
      vehicleType: serviceType === "ride" ? vehicleType : "delivery-vehicle",
      passengers: serviceType === "ride" ? passengers : "0",
      phoneNumber,
      paymentMethod,
      specialRequests,
      // Package delivery specific fields
      ...(serviceType === "delivery" && {
        packageSize,
        packageWeight,
        packageType,
        receiverName,
        receiverPhone,
        packageDescription,
      }),
    }

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData),
      });

      if (res.ok) {
        const { trackingCode } = await res.json();
        router.push(`/track/${trackingCode}`);
      } else {
        alert('Booking failed. Please try again.');
      }
    } catch (error) {
      console.error('Booking error:', error);
      alert('Booking failed. Please try again.');
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/cab5-logo.png" alt="CAB 5 Logo" width={60} height={60} className="object-contain" />
            <div>
              <h1 className="text-2xl font-bold text-foreground">CAB 5</h1>
              <p className="text-sm text-muted-foreground">Premium Taxi Service</p>
            </div>
          </Link>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 text-sm">
              <Phone className="h-4 w-4 text-yellow-600" />
              <span className="font-semibold">Call: (555) 123-TAXI</span>
            </div>
            <Link href="/">
              <Button variant="outline" className="border-yellow-500 text-yellow-700 hover:bg-yellow-50 bg-transparent">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Booking Form Section */}
      <section className="py-20 bg-gradient-to-br from-yellow-50 to-yellow-100">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-foreground mb-4">Book Your Service</h2>
              <p className="text-xl text-muted-foreground">Choose between cab ride or package delivery</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Booking Form - Takes 2 columns */}
              <div className="lg:col-span-2">
                <Card className="shadow-lg">
                  <CardHeader>
                    <Tabs
                      value={serviceType}
                      onValueChange={(value) => setServiceType(value as "ride" | "delivery")}
                      className="w-full"
                    >
                      <TabsList className="grid w-full grid-cols-2 mb-4">
                        <TabsTrigger value="ride" className="flex items-center gap-2">
                          <Car className="h-4 w-4" />
                          Cab Ride
                        </TabsTrigger>
                        <TabsTrigger value="delivery" className="flex items-center gap-2">
                          <Package className="h-4 w-4" />
                          Package Delivery
                        </TabsTrigger>
                      </TabsList>
                    </Tabs>
                    <CardTitle className="text-2xl text-center">
                      {serviceType === "ride" ? "Ride Details" : "Package Delivery Details"}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="space-y-2">
                        <Label htmlFor="pickup" className="text-lg font-semibold flex items-center gap-2">
                          <Navigation className="h-5 w-5 text-yellow-600" />
                          {serviceType === "ride" ? "Current Location (Pickup)" : "Pickup Location"}
                        </Label>
                        <Input
                          id="pickup"
                          type="text"
                          placeholder={
                            serviceType === "ride" ? "Enter your pickup address..." : "Enter package pickup address..."
                          }
                          value={pickupLocation}
                          onChange={(e) => setPickupLocation(e.target.value)}
                          className="text-lg py-6 border-2 focus:border-yellow-500"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="dropoff" className="text-lg font-semibold flex items-center gap-2">
                          <MapPin className="h-5 w-5 text-yellow-600" />
                          {serviceType === "ride" ? "Drop-off Location" : "Delivery Location"}
                        </Label>
                        <Input
                          id="dropoff"
                          type="text"
                          placeholder={
                            serviceType === "ride" ? "Enter your destination address..." : "Enter delivery address..."
                          }
                          value={dropoffLocation}
                          onChange={(e) => setDropoffLocation(e.target.value)}
                          className="text-lg py-6 border-2 focus:border-yellow-500"
                          required
                        />
                      </div>

                      {/* Date and time selection */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="date" className="text-lg font-semibold flex items-center gap-2">
                            <Calendar className="h-5 w-5 text-yellow-600" />
                            Date
                          </Label>
                          <Input
                            id="date"
                            type="date"
                            value={rideDate}
                            onChange={(e) => setRideDate(e.target.value)}
                            className="text-lg py-6 border-2 focus:border-yellow-500"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="time" className="text-lg font-semibold">
                            Time
                          </Label>
                          <Input
                            id="time"
                            type="time"
                            value={rideTime}
                            onChange={(e) => setRideTime(e.target.value)}
                            className="text-lg py-6 border-2 focus:border-yellow-500"
                            required
                          />
                        </div>
                      </div>

                      {serviceType === "ride" ? (
                        <>
                          <div className="space-y-2">
                            <Label className="text-lg font-semibold flex items-center gap-2">
                              <Users className="h-5 w-5 text-yellow-600" />
                              Number of Passengers
                            </Label>
                            <Select value={passengers} onValueChange={setPassengers} required>
                              <SelectTrigger className="text-lg py-6 border-2 focus:border-yellow-500">
                                <SelectValue placeholder="Number of passengers" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="1">1 Passenger</SelectItem>
                                <SelectItem value="2">2 Passengers</SelectItem>
                                <SelectItem value="3">3 Passengers</SelectItem>
                                <SelectItem value="4">4 Passengers</SelectItem>
                                <SelectItem value="5">5 Passengers</SelectItem>
                                <SelectItem value="6">6 Passengers</SelectItem>
                                <SelectItem value="7">7 Passengers</SelectItem>
                                <SelectItem value="8+">8+ Passengers</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-4">
                            <Label className="text-lg font-semibold flex items-center gap-2">
                              <Car className="h-5 w-5 text-yellow-600" />
                              Choose Your Vehicle
                            </Label>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {vehicleTypes.map((vehicle) => (
                                <div
                                  key={vehicle.id}
                                  className={`border-2 rounded-lg p-4 cursor-pointer transition-all hover:border-yellow-500 ${
                                    vehicleType === vehicle.id
                                      ? "border-yellow-500 bg-yellow-50"
                                      : "border-gray-200 bg-white"
                                  }`}
                                  onClick={() => setVehicleType(vehicle.id)}
                                >
                                  <div className="flex items-center gap-3 mb-2">
                                    <span className="text-2xl">{vehicle.icon}</span>
                                    <div className="flex-1">
                                      <h3 className="font-semibold text-lg">{vehicle.name}</h3>
                                      <p className="text-sm text-muted-foreground">{vehicle.description}</p>
                                    </div>
                                    <div className="text-right">
                                      <span className="text-lg font-bold text-yellow-600">{vehicle.price}</span>
                                      <p className="text-xs text-muted-foreground">Estimated</p>
                                    </div>
                                  </div>
                                  <input
                                    type="radio"
                                    name="vehicleType"
                                    value={vehicle.id}
                                    checked={vehicleType === vehicle.id}
                                    onChange={() => setVehicleType(vehicle.id)}
                                    className="sr-only"
                                    required
                                  />
                                </div>
                              ))}
                            </div>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="space-y-4 p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
                            <h3 className="font-semibold text-lg flex items-center gap-2">
                              <Package className="h-5 w-5 text-blue-600" />
                              Package Details
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label htmlFor="packageSize" className="font-semibold">
                                  Package Size *
                                </Label>
                                <Select value={packageSize} onValueChange={setPackageSize} required>
                                  <SelectTrigger id="packageSize" className="border-2 focus:border-yellow-500">
                                    <SelectValue placeholder="Select size" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="small">Small (up to 30cm)</SelectItem>
                                    <SelectItem value="medium">Medium (30-60cm)</SelectItem>
                                    <SelectItem value="large">Large (60-100cm)</SelectItem>
                                    <SelectItem value="extra-large">Extra Large (100cm+)</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>

                              <div className="space-y-2">
                                <Label htmlFor="packageWeight" className="font-semibold">
                                  Package Weight *
                                </Label>
                                <Select value={packageWeight} onValueChange={setPackageWeight} required>
                                  <SelectTrigger id="packageWeight" className="border-2 focus:border-yellow-500">
                                    <SelectValue placeholder="Select weight" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="light">Light (up to 2kg)</SelectItem>
                                    <SelectItem value="medium">Medium (2-5kg)</SelectItem>
                                    <SelectItem value="heavy">Heavy (5-10kg)</SelectItem>
                                    <SelectItem value="very-heavy">Very Heavy (10kg+)</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>

                            <div className="space-y-2">
                              <Label htmlFor="packageType" className="font-semibold">
                                Package Type *
                              </Label>
                              <Select value={packageType} onValueChange={setPackageType} required>
                                <SelectTrigger id="packageType" className="border-2 focus:border-yellow-500">
                                  <SelectValue placeholder="Select package type" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="standard">Standard</SelectItem>
                                  <SelectItem value="fragile">Fragile (Handle with care)</SelectItem>
                                  <SelectItem value="documents">Documents</SelectItem>
                                  <SelectItem value="food">Food Items</SelectItem>
                                  <SelectItem value="electronics">Electronics</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>

                            <div className="space-y-2">
                              <Label htmlFor="packageDescription" className="font-semibold">
                                Package Description
                              </Label>
                              <Textarea
                                id="packageDescription"
                                placeholder="Brief description of package contents..."
                                value={packageDescription}
                                onChange={(e) => setPackageDescription(e.target.value)}
                                className="border-2 focus:border-yellow-500 min-h-[80px]"
                              />
                            </div>
                          </div>

                          <div className="space-y-4 p-4 bg-green-50 rounded-lg border-2 border-green-200">
                            <h3 className="font-semibold text-lg flex items-center gap-2">
                              <Users className="h-5 w-5 text-green-600" />
                              Receiver Details
                            </h3>

                            <div className="space-y-2">
                              <Label htmlFor="receiverName" className="font-semibold">
                                Receiver Name *
                              </Label>
                              <Input
                                id="receiverName"
                                type="text"
                                placeholder="Enter receiver's full name..."
                                value={receiverName}
                                onChange={(e) => setReceiverName(e.target.value)}
                                className="border-2 focus:border-yellow-500"
                                required
                              />
                            </div>

                            <div className="space-y-2">
                              <Label htmlFor="receiverPhone" className="font-semibold">
                                Receiver Phone Number *
                              </Label>
                              <Input
                                id="receiverPhone"
                                type="tel"
                                placeholder="Enter receiver's phone number..."
                                value={receiverPhone}
                                onChange={(e) => setReceiverPhone(e.target.value)}
                                className="border-2 focus:border-yellow-500"
                                required
                              />
                            </div>
                          </div>
                        </>
                      )}

                      {/* Contact information */}
                      <div className="space-y-2">
                        <Label htmlFor="phone" className="text-lg font-semibold flex items-center gap-2">
                          <Phone className="h-5 w-5 text-yellow-600" />
                          {serviceType === "ride" ? "Phone Number" : "Sender Phone Number"}
                        </Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="Enter your phone number..."
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          className="text-lg py-6 border-2 focus:border-yellow-500"
                          required
                        />
                      </div>

                      {/* Payment method selection */}
                      <div className="space-y-2">
                        <Label className="text-lg font-semibold flex items-center gap-2">
                          <CreditCard className="h-5 w-5 text-yellow-600" />
                          Payment Method
                        </Label>
                        <Select value={paymentMethod} onValueChange={setPaymentMethod} required>
                          <SelectTrigger className="text-lg py-6 border-2 focus:border-yellow-500">
                            <SelectValue placeholder="Select payment method" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="cash">Cash on {serviceType === "ride" ? "Ride" : "Delivery"}</SelectItem>
                            <SelectItem value="card">Credit/Debit Card</SelectItem>
                            <SelectItem value="upi">UPI Payment</SelectItem>
                            <SelectItem value="wallet">Digital Wallet</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Special requests field */}
                      {serviceType === "ride" && (
                        <div className="space-y-2">
                          <Label htmlFor="requests" className="text-lg font-semibold">
                            Special Requests (Optional)
                          </Label>
                          <Textarea
                            id="requests"
                            placeholder="Child seat, pet-friendly, extra stops, etc..."
                            value={specialRequests}
                            onChange={(e) => setSpecialRequests(e.target.value)}
                            className="border-2 focus:border-yellow-500 min-h-[100px]"
                          />
                        </div>
                      )}

                      <div className="pt-6">
                        <Button
                          type="submit"
                          size="lg"
                          className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-semibold text-lg py-6"
                        >
                          {serviceType === "ride" ? "Request Cab" : "Request Package Delivery"}
                        </Button>
                      </div>
                    </form>

                    <div className="mt-8 p-6 bg-gray-50 rounded-lg">
                      <h3 className="text-lg font-semibold mb-3">What happens next?</h3>
                      <div className="space-y-2 text-muted-foreground">
                        {serviceType === "ride" ? (
                          <>
                            <p>• We'll call you within 2 minutes to confirm your booking</p>
                            <p>• Your driver will arrive at the pickup location</p>
                            <p>• Enjoy your safe and comfortable ride with CAB 5</p>
                          </>
                        ) : (
                          <>
                            <p>• We'll find the nearest available driver for package delivery</p>
                            <p>• Driver will pick up the package from the specified location</p>
                            <p>• Real-time tracking available for both sender and receiver</p>
                            <p>• Delivery confirmation via OTP or digital signature</p>
                          </>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="text-center mt-8">
                  <p className="text-muted-foreground mb-4">Need immediate assistance?</p>
                  <Button size="lg" className="bg-black hover:bg-gray-800 text-white font-semibold">
                    <Phone className="mr-2 h-5 w-5" />
                    Call (555) 123-TAXI
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-1">
                <div className="sticky top-8">
                  <FareEstimator />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
