"use client"

import { useState, useEffect } from "react"
import { AdminLayout } from "@/components/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAdminLanguage } from "@/contexts/admin-language-context"
import { useAdminTranslation } from "@/lib/admin-i18n"
import type { AdminLanguage } from "@/lib/admin-i18n"
import { useToast } from "@/hooks/use-toast"

interface Settings {
  smtp_host: string
  smtp_port: string
  smtp_user: string
  smtp_password: string
  smtp_from_email: string
  contact_email: string
  copyright_text: string
}

export default function SettingsPage() {
  const { language, setLanguage } = useAdminLanguage()
  const t = useAdminTranslation(language)
  const { toast } = useToast()
  const [settings, setSettings] = useState<Settings | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      const response = await fetch("/api/settings")
      if (response.ok) {
        const data = await response.json()
        setSettings(data)
      }
    } catch (error) {
      console.error("[v0] Error fetching settings:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleLanguageChange = (newLang: AdminLanguage) => {
    setLanguage(newLang)
    toast({
      title: t.settings.saved,
      description: t.settings.languageDescription,
    })
  }

  const handleSaveSettings = async () => {
    if (!settings) return
    setSaving(true)

    try {
      const response = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      })

      if (response.ok) {
        toast({
          title: t.settings.saved,
          description: "Settings saved successfully",
        })
      } else {
        throw new Error("Failed to save settings")
      }
    } catch (error) {
      console.error("[v0] Error saving settings:", error)
      toast({
        title: "Error",
        description: "Failed to save settings",
        variant: "destructive",
      })
    } finally {
      setSaving(false)
    }
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">{t.settings.title}</h1>
          <p className="text-gray-500 mt-1">{t.settings.general}</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>{t.settings.language}</CardTitle>
            <CardDescription>{t.settings.languageDescription}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="language">{t.settings.language}</Label>
              <Select value={language} onValueChange={(value) => handleLanguageChange(value as AdminLanguage)}>
                <SelectTrigger id="language" className="w-full max-w-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="de">{t.settings.german}</SelectItem>
                  <SelectItem value="en">{t.settings.english}</SelectItem>
                  <SelectItem value="pt">{t.settings.portuguese}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {loading ? (
          <Card>
            <CardContent className="py-8">
              <p className="text-center">Loading settings...</p>
            </CardContent>
          </Card>
        ) : (
          settings && (
            <>
              <Card>
                <CardHeader>
                  <CardTitle>SMTP Configuration</CardTitle>
                  <CardDescription>Configure email settings for contact form submissions</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="smtp_host">SMTP Host</Label>
                      <Input
                        id="smtp_host"
                        value={settings.smtp_host}
                        onChange={(e) => setSettings({ ...settings, smtp_host: e.target.value })}
                        placeholder="smtp.gmail.com"
                      />
                    </div>
                    <div>
                      <Label htmlFor="smtp_port">SMTP Port</Label>
                      <Input
                        id="smtp_port"
                        value={settings.smtp_port}
                        onChange={(e) => setSettings({ ...settings, smtp_port: e.target.value })}
                        placeholder="587"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="smtp_user">SMTP Username</Label>
                    <Input
                      id="smtp_user"
                      value={settings.smtp_user}
                      onChange={(e) => setSettings({ ...settings, smtp_user: e.target.value })}
                      placeholder="your-email@gmail.com"
                    />
                  </div>
                  <div>
                    <Label htmlFor="smtp_password">SMTP Password</Label>
                    <Input
                      id="smtp_password"
                      type="password"
                      value={settings.smtp_password}
                      onChange={(e) => setSettings({ ...settings, smtp_password: e.target.value })}
                      placeholder="••••••••"
                    />
                  </div>
                  <div>
                    <Label htmlFor="smtp_from_email">From Email</Label>
                    <Input
                      id="smtp_from_email"
                      value={settings.smtp_from_email}
                      onChange={(e) => setSettings({ ...settings, smtp_from_email: e.target.value })}
                      placeholder="noreply@jesuspizzafahrer.ch"
                    />
                  </div>
                  <div>
                    <Label htmlFor="contact_email">Contact Email (Receive submissions)</Label>
                    <Input
                      id="contact_email"
                      value={settings.contact_email}
                      onChange={(e) => setSettings({ ...settings, contact_email: e.target.value })}
                      placeholder="info@jesuspizzafahrer.ch"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Footer Copyright</CardTitle>
                  <CardDescription>Customize the copyright text in the footer</CardDescription>
                </CardHeader>
                <CardContent>
                  <Label htmlFor="copyright_text">Copyright Text</Label>
                  <Input
                    id="copyright_text"
                    value={settings.copyright_text}
                    onChange={(e) => setSettings({ ...settings, copyright_text: e.target.value })}
                    placeholder="© 2025 Jesus Pizzafahrer. Alle Rechte vorbehalten."
                  />
                </CardContent>
              </Card>

              <div className="flex justify-end">
                <Button onClick={handleSaveSettings} disabled={saving}>
                  {saving ? "Saving..." : "Save Settings"}
                </Button>
              </div>
            </>
          )
        )}
      </div>
    </AdminLayout>
  )
}
