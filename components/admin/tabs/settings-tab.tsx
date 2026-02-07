import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2 } from "lucide-react"

export function SettingsTab() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>System Configuration</CardTitle>
          <CardDescription>Manage pricing, service areas, and system settings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-4">Pricing Configuration</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Base Fare (Rs)</Label>
                <Input type="number" defaultValue="50" />
              </div>
              <div className="space-y-2">
                <Label>Per KM Rate (Rs)</Label>
                <Input type="number" defaultValue="25" />
              </div>
              <div className="space-y-2">
                <Label>Waiting Charges (Rs/min)</Label>
                <Input type="number" defaultValue="2" />
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Service Areas</h3>
            <div className="space-y-2">
              <div className="flex gap-2">
                <Input placeholder="Add new service area..." />
                <Button className="bg-yellow-500 hover:bg-yellow-600 text-black">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2 mt-4">
                {["Downtown", "Airport", "Suburbs", "Business District", "Gurgaon", "Noida"].map((area) => (
                  <Badge key={area} variant="secondary" className="px-3 py-1">
                    {area}
                    <button className="ml-2 hover:text-red-600">×</button>
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Promo Codes</h3>
            <div className="space-y-4">
              <div className="flex gap-2">
                <Input placeholder="Promo code" className="flex-1" />
                <Input placeholder="Discount %" type="number" className="w-32" />
                <Button className="bg-yellow-500 hover:bg-yellow-600 text-black">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <div className="border rounded-lg p-4 space-y-2">
                {[
                  { code: "FIRST50", discount: "50%", uses: 234 },
                  { code: "WEEKEND20", discount: "20%", uses: 567 },
                ].map((promo) => (
                  <div key={promo.code} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <div>
                      <p className="font-semibold">{promo.code}</p>
                      <p className="text-sm text-muted-foreground">
                        {promo.discount} off • {promo.uses} uses
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <Button className="bg-yellow-500 hover:bg-yellow-600 text-black">Save All Settings</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>Configure system notifications and alerts</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-3 border rounded-lg">
            <div>
              <p className="font-medium">Email Notifications</p>
              <p className="text-sm text-muted-foreground">Send email alerts for important events</p>
            </div>
            <input type="checkbox" defaultChecked className="h-5 w-5" />
          </div>
          <div className="flex items-center justify-between p-3 border rounded-lg">
            <div>
              <p className="font-medium">SMS Notifications</p>
              <p className="text-sm text-muted-foreground">Send SMS alerts to drivers and customers</p>
            </div>
            <input type="checkbox" defaultChecked className="h-5 w-5" />
          </div>
          <div className="flex items-center justify-between p-3 border rounded-lg">
            <div>
              <p className="font-medium">Push Notifications</p>
              <p className="text-sm text-muted-foreground">Send push notifications via mobile app</p>
            </div>
            <input type="checkbox" defaultChecked className="h-5 w-5" />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
