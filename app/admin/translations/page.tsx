import { AdminLayout } from "@/components/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Languages } from "lucide-react"

export default function TranslationsManagement() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Translations Management</h1>
          <p className="text-gray-500 mt-1">Manage site translations for DE, EN, and PT-BR</p>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Languages className="h-5 w-5 text-purple-600" />
              <CardTitle>Translation System</CardTitle>
            </div>
            <CardDescription>Coming soon - Full translation management interface</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">
              This section will allow you to manage all site translations across German, English, and Portuguese
              languages.
            </p>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
