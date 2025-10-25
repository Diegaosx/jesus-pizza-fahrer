"use client"

import { AdminLayout } from "@/components/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, ShoppingBag, Languages, TrendingUp } from "lucide-react"
import { useAdminLanguage } from "@/contexts/admin-language-context"
import { useAdminTranslation } from "@/lib/admin-i18n"

export default function AdminDashboard() {
  const { language } = useAdminLanguage()
  const t = useAdminTranslation(language)

  const stats = [
    {
      title: t.dashboard.totalPages,
      value: "5",
      description: "Active pages",
      icon: FileText,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: t.dashboard.totalProducts,
      value: "6",
      description: "Pizza varieties",
      icon: ShoppingBag,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: t.dashboard.totalTranslations,
      value: "3",
      description: "DE, EN, PT-BR",
      icon: Languages,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      title: t.dashboard.activeUsers,
      value: "Coming Soon",
      description: "Track orders",
      icon: TrendingUp,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
  ]

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">{t.dashboard.title}</h1>
          <p className="text-gray-500 mt-1">{t.dashboard.welcome}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <Card key={stat.title}>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">{stat.title}</CardTitle>
                  <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                    <Icon className={`h-4 w-4 ${stat.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="text-xs text-gray-500 mt-1">{stat.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>{t.dashboard.quickActions}</CardTitle>
            <CardDescription>{t.dashboard.overview}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <a
                href="/admin/pages"
                className="p-4 border rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <FileText className="h-6 w-6 text-blue-600 mb-2" />
                <h3 className="font-semibold">{t.dashboard.managePages}</h3>
                <p className="text-sm text-gray-500">Manage page content and translations</p>
              </a>
              <a
                href="/admin/products"
                className="p-4 border rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <ShoppingBag className="h-6 w-6 text-green-600 mb-2" />
                <h3 className="font-semibold">{t.dashboard.manageProducts}</h3>
                <p className="text-sm text-gray-500">Add, edit, or remove pizzas</p>
              </a>
              <a
                href="/admin/translations"
                className="p-4 border rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <Languages className="h-6 w-6 text-purple-600 mb-2" />
                <h3 className="font-semibold">{t.dashboard.manageTranslations}</h3>
                <p className="text-sm text-gray-500">Update site translations</p>
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
