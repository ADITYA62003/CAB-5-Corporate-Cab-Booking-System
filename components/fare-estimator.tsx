"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Calculator, MapPin, Navigation } from "lucide-react"

export function FareEstimator() {
  const [distance, setDistance] = useState("")
  const [vehicleType, setVehicleType] = useState("")
  const [estimatedFare, setEstimatedFare] = useState<number | null>(null)

  const vehicleRates = {
    auto: { base: 50, perKm: 12, name: "Auto Rickshaw" },
    standard: { base: 80, perKm: 18, name: "Standard Taxi" },
    premium: { base: 150, perKm: 25, name: "Premium Car" },
    suv: { base: 200, perKm: 30, name: "SUV" },
    van: { base: 250, perKm: 35, name: "Mini Van" },
    accessible: { base: 100, perKm: 20, name: "Wheelchair Accessible" },
  }

  const calculateFare = () => {
    if (!distance || !vehicleType) return

    const distanceNum = Number.parseFloat(distance)
    const rate = vehicleRates[vehicleType as keyof typeof vehicleRates]

    if (rate && distanceNum > 0) {
      const fare = rate.base + rate.perKm * distanceNum
      setEstimatedFare(Math.round(fare))
    }
  }

  return (
    <Card className="border-2 border-blue-200 bg-blue-50">
      <CardHeader className="bg-gradient-to-r from-blue-100 to-blue-50">
        <CardTitle className="flex items-center gap-2 text-blue-900">
          <Calculator className="h-5 w-5" />
          Fare Estimator
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6 space-y-4">
        <div className="space-y-2">
          <Label htmlFor="distance" className="flex items-center gap-2 font-semibold">
            <Navigation className="h-4 w-4 text-blue-600" />
            Distance (km)
          </Label>
          <Input
            id="distance"
            type="number"
            placeholder="Enter distance in kilometers"
            value={distance}
            onChange={(e) => setDistance(e.target.value)}
            className="border-2 focus:border-blue-500"
            min="0"
            step="0.1"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="vehicle-type" className="flex items-center gap-2 font-semibold">
            <MapPin className="h-4 w-4 text-blue-600" />
            Vehicle Type
          </Label>
          <Select value={vehicleType} onValueChange={setVehicleType}>
            <SelectTrigger id="vehicle-type" className="border-2 focus:border-blue-500">
              <SelectValue placeholder="Select vehicle type" />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(vehicleRates).map(([key, value]) => (
                <SelectItem key={key} value={key}>
                  {value.name} (Rs {value.base} base + Rs {value.perKm}/km)
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Button
          onClick={calculateFare}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold"
          disabled={!distance || !vehicleType}
        >
          Calculate Fare
        </Button>

        {estimatedFare !== null && (
          <div className="mt-6 p-6 bg-white rounded-lg border-2 border-blue-300 text-center">
            <p className="text-sm text-muted-foreground mb-2">Estimated Fare</p>
            <p className="text-4xl font-bold text-blue-600">Rs {estimatedFare}</p>
            <p className="text-xs text-muted-foreground mt-2">* Actual fare may vary based on traffic and route</p>
          </div>
        )}

        <div className="mt-4 p-4 bg-white rounded-lg border border-blue-200">
          <p className="text-xs text-muted-foreground mb-2 font-semibold">Fare Calculation:</p>
          <p className="text-xs text-muted-foreground">Base Fare + (Distance × Per KM Rate)</p>
        </div>
      </CardContent>
    </Card>
  )
}
