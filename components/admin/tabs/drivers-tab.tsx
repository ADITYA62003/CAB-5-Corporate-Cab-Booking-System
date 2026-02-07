import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Download, Plus, Search, Eye, Edit, Ban, Car, CheckCircle, XCircle } from "lucide-react"

const mockDrivers = [
  {
    id: 1,
    name: "Rajesh Kumar",
    email: "rajesh@cab5.com",
    phone: "+91 98765 11111",
    vehicle: "Honda City",
    plate: "DL-01-AB-1234",
    rating: 4.8,
    rides: 234,
    status: "online",
    verified: true,
  },
  {
    id: 2,
    name: "Amit Singh",
    email: "amit@cab5.com",
    phone: "+91 98765 22222",
    vehicle: "Toyota Innova",
    plate: "DL-02-CD-5678",
    rating: 4.6,
    rides: 189,
    status: "offline",
    verified: true,
  },
  {
    id: 3,
    name: "Suresh Patel",
    email: "suresh@cab5.com",
    phone: "+91 98765 33333",
    vehicle: "Maruti Swift",
    plate: "DL-03-EF-9012",
    rating: 4.9,
    rides: 312,
    status: "online",
    verified: false,
  },
]

export function DriversTab() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Driver Management</CardTitle>
            <CardDescription>Manage driver accounts, verification, and performance</CardDescription>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-2 bg-transparent">
              <Download className="h-4 w-4" />
              Export
            </Button>
            <Button size="sm" className="gap-2 bg-yellow-500 hover:bg-yellow-600 text-black">
              <Plus className="h-4 w-4" />
              Add Driver
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search drivers..." className="pl-10" />
          </div>
          <Select defaultValue="all">
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="online">Online</SelectItem>
              <SelectItem value="offline">Offline</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="border rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Driver</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Vehicle</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Rating</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Rides</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Status</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Verified</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {mockDrivers.map((driver) => (
                <tr key={driver.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                        <Car className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium">{driver.name}</p>
                        <p className="text-sm text-muted-foreground">{driver.phone}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-sm font-medium">{driver.vehicle}</p>
                    <p className="text-xs text-muted-foreground">{driver.plate}</p>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-500">★</span>
                      <span className="font-medium">{driver.rating}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm">{driver.rides}</td>
                  <td className="px-4 py-3">
                    <Badge
                      variant={driver.status === "online" ? "default" : "secondary"}
                      className={driver.status === "online" ? "bg-green-500" : ""}
                    >
                      {driver.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    {driver.verified ? (
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-600" />
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Ban className="h-4 w-4" />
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
