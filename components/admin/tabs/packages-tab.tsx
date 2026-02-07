import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Download, Search, Eye, UserCheck } from "lucide-react"

const mockPackages = [
  {
    id: "P001",
    sender: "John Doe",
    receiver: "Alice Brown",
    pickup: "Connaught Place",
    dropoff: "Dwarka",
    driver: "Rajesh Kumar",
    status: "delivered",
    weight: "2kg",
    fare: 150,
  },
  {
    id: "P002",
    sender: "Jane Smith",
    receiver: "Bob Wilson",
    pickup: "Rohini",
    dropoff: "Vasant Kunj",
    driver: "Amit Singh",
    status: "in-transit",
    weight: "5kg",
    fare: 280,
  },
  {
    id: "P003",
    sender: "Mike Johnson",
    receiver: "Carol Davis",
    pickup: "Lajpat Nagar",
    dropoff: "Saket",
    driver: null,
    status: "pending",
    weight: "1kg",
    fare: 120,
  },
]

export function PackagesTab() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Package Delivery Management</CardTitle>
            <CardDescription>Track and manage package deliveries</CardDescription>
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
            <Input placeholder="Search packages..." className="pl-10" />
          </div>
          <Select defaultValue="all">
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="delivered">Delivered</SelectItem>
              <SelectItem value="in-transit">In Transit</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="border rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Package ID</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Sender</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Receiver</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Route</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Weight</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Driver</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Status</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {mockPackages.map((pkg) => (
                <tr key={pkg.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-mono text-sm">{pkg.id}</td>
                  <td className="px-4 py-3 text-sm">{pkg.sender}</td>
                  <td className="px-4 py-3 text-sm">{pkg.receiver}</td>
                  <td className="px-4 py-3">
                    <div className="text-sm">
                      <p className="font-medium">{pkg.pickup}</p>
                      <p className="text-muted-foreground">→ {pkg.dropoff}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm">{pkg.weight}</td>
                  <td className="px-4 py-3 text-sm">{pkg.driver || "Unassigned"}</td>
                  <td className="px-4 py-3">
                    <Badge
                      variant={
                        pkg.status === "delivered" ? "default" : pkg.status === "in-transit" ? "secondary" : "outline"
                      }
                      className={
                        pkg.status === "delivered" ? "bg-green-500" : pkg.status === "in-transit" ? "bg-blue-500" : ""
                      }
                    >
                      {pkg.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      {!pkg.driver && (
                        <Button variant="ghost" size="sm">
                          <UserCheck className="h-4 w-4" />
                        </Button>
                      )}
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
