"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import type { Language } from "@/lib/i18n"
import Image from "next/image"
import { useToast } from "@/hooks/use-toast"

interface ContactContent {
  title: string
  contact_name: string
  contact_phone: string
  contact_email: string
  form_name_label: string
  form_email_label: string
  form_message_label: string
  form_submit_button: string
  form_success_message: string
  form_error_message: string
}

export default function KontaktPage() {
  const [currentLang, setCurrentLang] = useState<Language>("de")
  const [content, setContent] = useState<ContactContent | null>(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const { toast } = useToast()

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  useEffect(() => {
    fetchContent()
  }, [currentLang])

  const fetchContent = async () => {
    try {
      const response = await fetch(`/api/contact-content?lang=${currentLang}`)
      if (response.ok) {
        const data = await response.json()
        setContent(data as ContactContent)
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
    const defaults: Record<Language, ContactContent> = {
      de: {
        title: "KONTAKT",
        contact_name: "CARLOS DE JESUS",
        contact_phone: "Mobil: 076 593 11 27",
        contact_email: "info@jesuspizzafahrer.ch",
        form_name_label: "Name",
        form_email_label: "Email",
        form_message_label: "Mitteilung",
        form_submit_button: "SENDEN",
        form_success_message: "Nachricht erfolgreich gesendet!",
        form_error_message: "Fehler beim Senden der Nachricht.",
      },
      en: {
        title: "CONTACT",
        contact_name: "CARLOS DE JESUS",
        contact_phone: "Mobile: 076 593 11 27",
        contact_email: "info@jesuspizzafahrer.ch",
        form_name_label: "Name",
        form_email_label: "Email",
        form_message_label: "Message",
        form_submit_button: "SEND",
        form_success_message: "Message sent successfully!",
        form_error_message: "Error sending message.",
      },
      pt: {
        title: "CONTATO",
        contact_name: "CARLOS DE JESUS",
        contact_phone: "Celular: 076 593 11 27",
        contact_email: "info@jesuspizzafahrer.ch",
        form_name_label: "Nome",
        form_email_label: "Email",
        form_message_label: "Mensagem",
        form_submit_button: "ENVIAR",
        form_success_message: "Mensagem enviada com sucesso!",
        form_error_message: "Erro ao enviar mensagem.",
      },
    }
    setContent(defaults[currentLang])
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        toast({
          title: content?.form_success_message || "Success",
          description: "We will get back to you soon.",
        })
        setFormData({ name: "", email: "", message: "" })
      } else {
        throw new Error("Failed to send message")
      }
    } catch (error) {
      console.error("[v0] Error submitting contact form:", error)
      toast({
        title: content?.form_error_message || "Error",
        description: "Please try again later.",
        variant: "destructive",
      })
    } finally {
      setSubmitting(false)
    }
  }

  if (loading || !content) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header currentLang={currentLang} onLanguageChange={setCurrentLang} />
        <main className="flex-1 flex items-center justify-center">
          <p>Loading...</p>
        </main>
        <Footer currentLang={currentLang} />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header currentLang={currentLang} onLanguageChange={setCurrentLang} />

      <PageHero title={content.title} />

      <main className="flex-1 bg-yellow-400 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left side - Contact info with logo */}
            <div className="space-y-6">
              <div className="flex justify-center md:justify-start">
                <div className="relative w-64 h-48">
                  <Image
                    src="/images/design-mode/pizzeirooooooooo.png"
                    alt="Jesus Pizzafahrer"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
              <div className="text-center md:text-left space-y-2">
                <h2 className="text-3xl font-bold text-gray-900">{content.contact_name}</h2>
                <p className="text-lg text-gray-800">{content.contact_phone}</p>
                <p className="text-lg text-gray-800">{content.contact_email}</p>
              </div>
            </div>

            {/* Right side - Contact form */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <input
                    type="text"
                    placeholder={content.form_name_label}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-green-600 focus:border-transparent"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder={content.form_email_label}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-green-600 focus:border-transparent"
                  />
                </div>
                <div>
                  <textarea
                    placeholder={content.form_message_label}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-green-600 focus:border-transparent resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-green-600 text-white font-bold py-3 px-6 rounded hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? "..." : content.form_submit_button}
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>

      <Footer currentLang={currentLang} />
    </div>
  )
}
