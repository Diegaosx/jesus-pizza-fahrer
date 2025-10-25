"use client"

import { AdminLayout } from "@/components/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAdminLanguage } from "@/contexts/admin-language-context"
import { useAdminTranslation } from "@/lib/admin-i18n"
import type { AdminLanguage } from "@/lib/admin-i18n"
import { useToast } from "@/hooks/use-toast"

export default function SettingsPage() {
  const { language, setLanguage } = useAdminLanguage()
  const t = useAdminTranslation(language)
  const { toast } = useToast()

  const handleLanguageChange = (newLang: AdminLanguage) => {
    setLanguage(newLang)
    toast({
      title: t.settings.saved,
      description: t.settings.languageDescription,
    })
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

        <Card>
          <CardHeader>
            <CardTitle>{t.settings.account}</CardTitle>
            <CardDescription>Manage your account settings</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-500">Account settings coming soon...</p>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
