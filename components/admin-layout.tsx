"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import {
  LayoutDashboard,
  FileText,
  ShoppingBag,
  Languages,
  LogOut,
  Menu,
  X,
  Settings,
  ShoppingCart,
  UtensilsCrossed,
  MapPin,
  Mail,
  User,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { useAdminLanguage } from "@/contexts/admin-language-context"
import { useAdminTranslation } from "@/lib/admin-i18n"

interface AdminLayoutProps {
  children: React.ReactNode
}

function SwitzerlandClock() {
  const [time, setTime] = useState<string>("")

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      const formatter = new Intl.DateTimeFormat("de-CH", {
        timeZone: "Europe/Zurich",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      })
      setTime(formatter.format(now))
    }

    updateTime()
    const interval = setInterval(updateTime, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex items-center gap-2 text-sm text-gray-600">
      <span className="font-medium">Berna:</span>
      <span className="font-mono">{time || "00:00:00"}</span>
    </div>
  )
}

export function AdminLayout({ children }: AdminLayoutProps) {
  const [user, setUser] = useState<{ name: string; email: string } | null>(null)
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const router = useRouter()
  const pathname = usePathname()
  const { toast } = useToast()
  const { language } = useAdminLanguage()
  const t = useAdminTranslation(language)

  useEffect(() => {
    // Fetch current user
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => {
        if (data.user) {
          setUser(data.user)
        }
      })
      .catch(() => {
        router.push("/login")
      })
  }, [router])

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" })
      toast({
        title: "Logged out",
        description: "You have been successfully logged out",
      })
      router.push("/login")
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to logout",
        variant: "destructive",
      })
    }
  }

  const menuItems = [
    { href: "/admin", icon: LayoutDashboard, label: t.nav.dashboard },
    { href: "/admin/pages", icon: FileText, label: t.nav.pages },
    { href: "/admin/orders", icon: ShoppingCart, label: t.nav.orders || "Pedidos" },
    { href: "/admin/menus", icon: UtensilsCrossed, label: "Menüs" },
    { href: "/admin/standorte", icon: MapPin, label: "Standorte" }, // Added Standorte menu item
    { href: "/admin/kontakt", icon: Mail, label: "Kontakt" }, // Added Kontakt menu item
    { href: "/admin/products", icon: ShoppingBag, label: t.nav.products },
    { href: "/admin/translations", icon: Languages, label: t.nav.translations },
    { href: "/admin/settings", icon: Settings, label: t.nav.settings },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-40 h-screen transition-transform ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } bg-white border-r border-gray-200 w-64`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between p-4 border-b">
            <div className="flex items-center gap-2">
              <div className="relative w-10 h-10">
                <Image
                  src="/images/design-mode/Jesus-Pizzafahrer-logo2.png"
                  alt="Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="font-bold text-lg">Admin</span>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setIsSidebarOpen(false)} className="lg:hidden">
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link key={item.href} href={item.href}>
                  <Button
                    variant={isActive ? "secondary" : "ghost"}
                    className={`w-full justify-start ${isActive ? "bg-red-50 text-red-600 hover:bg-red-100" : ""}`}
                  >
                    <Icon className="mr-2 h-4 w-4" />
                    {item.label}
                  </Button>
                </Link>
              )
            })}
          </nav>

          {/* User info and logout */}
          <div className="p-4 border-t">
            {user && (
              <Link href="/admin/profile">
                <div className="mb-3 p-2 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer group">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">{user.name}</p>
                      <p className="text-xs text-gray-500">{user.email}</p>
                    </div>
                    <User className="h-4 w-4 text-gray-400 group-hover:text-gray-600" />
                  </div>
                </div>
              </Link>
            )}
            <Button
              variant="outline"
              className="w-full justify-start text-red-600 bg-transparent"
              onClick={handleLogout}
            >
              <LogOut className="mr-2 h-4 w-4" />
              {t.nav.logout}
            </Button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className={`transition-all ${isSidebarOpen ? "lg:ml-64" : ""}`}>
        {/* Top bar */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
          <div className="flex items-center justify-between p-4">
            <Button variant="ghost" size="icon" onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="lg:hidden">
              <Menu className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-4">
              <SwitzerlandClock />
              <Link href="/" target="_blank">
                <Button variant="outline" size="sm">
                  View Site
                </Button>
              </Link>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-6">{children}</main>
      </div>

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden" onClick={() => setIsSidebarOpen(false)} />
      )}
    </div>
  )
}
