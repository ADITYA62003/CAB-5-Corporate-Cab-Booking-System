import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Download, Search, Eye, MapPin } from "lucide-react"

const mockRides = [
  {
    id: "R001",
    customer: "John Doe",
    driver: "Rajesh Kumar",
    pickup: "Connaught Place",
    dropoff: "Airport",
    fare: 450,
    status: "completed",
    date: "2025-01-10 14:30",
  },
  {
    id: "R002",
    customer: "Jane Smith",
    driver: "Amit Singh",
    pickup: "Nehru Place",
    dropoff: "Gurgaon",
    fare: 680,
    status: "ongoing",
    date: "2025-01-10 15:45",
  },
  {
    id: "R003",
    customer: "Mike Johnson",
    driver: "Suresh Patel",
    pickup: "Karol Bagh",
    dropoff: "Noida",
    fare: 520,
    status: "pending",
    date: "2025-01-10 16:00",
  },
]

export function RidesTab() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Ride Management</CardTitle>
            <CardDescription>Monitor and manage all ride bookings</CardDescription>
          </div>
          <Button variant="outline" size="sm" className="gap-2 bg-transparent">
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search rides..." className="pl-10" />
          </div>
          <Select defaultValue="all">
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="ongoing">Ongoing</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="border rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Ride ID</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Customer</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Driver</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Route</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Fare</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Status</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {mockRides.map((ride) => (
                <tr key={ride.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-mono text-sm">{ride.id}</td>
                  <td className="px-4 py-3 text-sm">{ride.customer}</td>
                  <td className="px-4 py-3 text-sm">{ride.driver}</td>
                  <td className="px-4 py-3">
                    <div className="text-sm">
                      <p className="font-medium">{ride.pickup}</p>
                      <p className="text-muted-foreground">→ {ride.dropoff}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-semibold">Rs {ride.fare}</td>
                  <td className="px-4 py-3">
                    <Badge
                      variant={
                        ride.status === "completed" ? "default" : ride.status === "ongoing" ? "secondary" : "outline"
                      }
                      className={
                        ride.status === "completed" ? "bg-green-500" : ride.status === "ongoing" ? "bg-blue-500" : ""
                      }
                    >
                      {ride.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <MapPin className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
