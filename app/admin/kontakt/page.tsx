"use client"

import { useState, useEffect } from "react"
import { AdminLayout } from "@/components/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/hooks/use-toast"
import { useAdminLanguage } from "@/contexts/admin-language-context"

interface ContactContent {
  title_de: string
  title_en: string
  title_pt: string
  contact_name_de: string
  contact_name_en: string
  contact_name_pt: string
  contact_phone_de: string
  contact_phone_en: string
  contact_phone_pt: string
  contact_email_de: string
  contact_email_en: string
  contact_email_pt: string
  form_name_label_de: string
  form_name_label_en: string
  form_name_label_pt: string
  form_email_label_de: string
  form_email_label_en: string
  form_email_label_pt: string
  form_message_label_de: string
  form_message_label_en: string
  form_message_label_pt: string
  form_submit_button_de: string
  form_submit_button_en: string
  form_submit_button_pt: string
  form_success_message_de: string
  form_success_message_en: string
  form_success_message_pt: string
  form_error_message_de: string
  form_error_message_en: string
  form_error_message_pt: string
}

export default function AdminKontaktPage() {
  const [content, setContent] = useState<ContactContent | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const { toast } = useToast()
  const { t } = useAdminLanguage()

  useEffect(() => {
    fetchContent()
  }, [])

  const fetchContent = async () => {
    try {
      const response = await fetch("/api/admin/contact-content")
      if (response.ok) {
        const data = await response.json()
        setContent(data)
      } else {
        console.error("[v0] Failed to fetch contact content")
        setDefaultContent()
      }
    } catch (error) {
      console.error("[v0] Error fetching contact content:", error)
      setDefaultContent()
    } finally {
      setLoading(false)
    }
  }

  const setDefaultContent = () => {
    setContent({
      title_de: "KONTAKT",
      title_en: "CONTACT",
      title_pt: "CONTATO",
      contact_name_de: "CARLOS DE JESUS",
      contact_name_en: "CARLOS DE JESUS",
      contact_name_pt: "CARLOS DE JESUS",
      contact_phone_de: "Mobil: 076 593 11 27",
      contact_phone_en: "Mobile: 076 593 11 27",
      contact_phone_pt: "Celular: 076 593 11 27",
      contact_email_de: "info@jesuspizzafahrer.ch",
      contact_email_en: "info@jesuspizzafahrer.ch",
      contact_email_pt: "info@jesuspizzafahrer.ch",
      form_name_label_de: "Name",
      form_name_label_en: "Name",
      form_name_label_pt: "Nome",
      form_email_label_de: "Email",
      form_email_label_en: "Email",
      form_email_label_pt: "Email",
      form_message_label_de: "Mitteilung",
      form_message_label_en: "Message",
      form_message_label_pt: "Mensagem",
      form_submit_button_de: "SENDEN",
      form_submit_button_en: "SEND",
      form_submit_button_pt: "ENVIAR",
      form_success_message_de: "Nachricht erfolgreich gesendet!",
      form_success_message_en: "Message sent successfully!",
      form_success_message_pt: "Mensagem enviada com sucesso!",
      form_error_message_de: "Fehler beim Senden der Nachricht.",
      form_error_message_en: "Error sending message.",
      form_error_message_pt: "Erro ao enviar mensagem.",
    })
  }

  const handleSave = async () => {
    if (!content) return
    setSaving(true)

    try {
      const response = await fetch("/api/admin/contact-content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      })

      if (response.ok) {
        toast({
          title: t?.common?.saved || "Saved",
          description: t?.common?.changesSaved || "Changes saved successfully",
        })
      } else {
        throw new Error("Failed to save")
      }
    } catch (error) {
      console.error("[v0] Error saving contact content:", error)
      toast({
        title: "Error",
        description: "Failed to save changes",
        variant: "destructive",
      })
    } finally {
      setSaving(false)
    }
  }

  if (loading || !content) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <p>{t?.common?.loading || "Loading..."}</p>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Contact Page Management</h1>
          <p className="text-gray-500 mt-1">Manage contact page content in all languages</p>
        </div>

        <Tabs defaultValue="de" className="w-full">
          <TabsList>
            <TabsTrigger value="de">Deutsch (DE)</TabsTrigger>
            <TabsTrigger value="en">English (EN)</TabsTrigger>
            <TabsTrigger value="pt">Português (PT)</TabsTrigger>
          </TabsList>

          {["de", "en", "pt"].map((lang) => (
            <TabsContent key={lang} value={lang} className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Page Title</CardTitle>
                  <CardDescription>Main page title displayed in the hero section</CardDescription>
                </CardHeader>
                <CardContent>
                  <Input
                    value={content[`title_${lang}` as keyof ContactContent] || ""}
                    onChange={(e) => setContent({ ...content, [`title_${lang}`]: e.target.value })}
                    placeholder="KONTAKT"
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Contact Information</CardTitle>
                  <CardDescription>Display contact details on the left side</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Name</Label>
                    <Input
                      value={content[`contact_name_${lang}` as keyof ContactContent] || ""}
                      onChange={(e) => setContent({ ...content, [`contact_name_${lang}`]: e.target.value })}
                      placeholder="CARLOS DE JESUS"
                    />
                  </div>
                  <div>
                    <Label>Phone</Label>
                    <Input
                      value={content[`contact_phone_${lang}` as keyof ContactContent] || ""}
                      onChange={(e) => setContent({ ...content, [`contact_phone_${lang}`]: e.target.value })}
                      placeholder="Mobil: 076 593 11 27"
                    />
                  </div>
                  <div>
                    <Label>Email</Label>
                    <Input
                      value={content[`contact_email_${lang}` as keyof ContactContent] || ""}
                      onChange={(e) => setContent({ ...content, [`contact_email_${lang}`]: e.target.value })}
                      placeholder="info@jesuspizzafahrer.ch"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Form Labels</CardTitle>
                  <CardDescription>Contact form field labels and buttons</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Name Field Label</Label>
                    <Input
                      value={content[`form_name_label_${lang}` as keyof ContactContent] || ""}
                      onChange={(e) => setContent({ ...content, [`form_name_label_${lang}`]: e.target.value })}
                      placeholder="Name"
                    />
                  </div>
                  <div>
                    <Label>Email Field Label</Label>
                    <Input
                      value={content[`form_email_label_${lang}` as keyof ContactContent] || ""}
                      onChange={(e) => setContent({ ...content, [`form_email_label_${lang}`]: e.target.value })}
                      placeholder="Email"
                    />
                  </div>
                  <div>
                    <Label>Message Field Label</Label>
                    <Input
                      value={content[`form_message_label_${lang}` as keyof ContactContent] || ""}
                      onChange={(e) => setContent({ ...content, [`form_message_label_${lang}`]: e.target.value })}
                      placeholder="Mitteilung"
                    />
                  </div>
                  <div>
                    <Label>Submit Button Text</Label>
                    <Input
                      value={content[`form_submit_button_${lang}` as keyof ContactContent] || ""}
                      onChange={(e) => setContent({ ...content, [`form_submit_button_${lang}`]: e.target.value })}
                      placeholder="SENDEN"
                    />
                  </div>
                  <div>
                    <Label>Success Message</Label>
                    <Input
                      value={content[`form_success_message_${lang}` as keyof ContactContent] || ""}
                      onChange={(e) => setContent({ ...content, [`form_success_message_${lang}`]: e.target.value })}
                      placeholder="Nachricht erfolgreich gesendet!"
                    />
                  </div>
                  <div>
                    <Label>Error Message</Label>
                    <Input
                      value={content[`form_error_message_${lang}` as keyof ContactContent] || ""}
                      onChange={(e) => setContent({ ...content, [`form_error_message_${lang}`]: e.target.value })}
                      placeholder="Fehler beim Senden der Nachricht."
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>

        <div className="flex justify-end">
          <Button onClick={handleSave} disabled={saving}>
            {saving ? t?.common?.saving || "Saving..." : t?.common?.save || "Save Changes"}
          </Button>
        </div>
      </div>
    </AdminLayout>
  )
}
