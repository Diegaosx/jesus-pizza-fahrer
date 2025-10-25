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

      <main className="flex-1 bg-[#FFD700] py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-start">
            {/* Left side - Contact info with logo */}
            <div className="flex flex-col items-center md:items-start space-y-4">
              {/* Logo */}
              <div className="relative w-48 h-48 md:w-56 md:h-56">
                <Image
                  src="/images/design-mode/pizzeirooooooooo.png"
                  alt="Jesus Pizzafahrer"
                  fill
                  className="object-contain"
                />
              </div>

              {/* Contact info - closer to logo */}
              <div className="text-center md:text-left space-y-1 pt-2">
                <h2 className="text-2xl md:text-3xl font-bold text-black">{content.contact_name}</h2>
                <p className="text-base md:text-lg text-black">{content.contact_phone}</p>
                <p className="text-base md:text-lg text-black">{content.contact_email}</p>
              </div>
            </div>

            {/* Right side - Contact form without background */}
            <div className="w-full">
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name input with white background */}
                <div>
                  <input
                    type="text"
                    placeholder={content.form_name_label}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-white text-gray-900 placeholder:text-gray-500 border border-gray-300 rounded focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none"
                  />
                </div>

                {/* Email input with white background */}
                <div>
                  <input
                    type="email"
                    placeholder={content.form_email_label}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-white text-gray-900 placeholder:text-gray-500 border border-gray-300 rounded focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none"
                  />
                </div>

                {/* Message textarea with white background */}
                <div>
                  <textarea
                    placeholder={content.form_message_label}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-white text-gray-900 placeholder:text-gray-500 border border-gray-300 rounded focus:ring-2 focus:ring-green-600 focus:border-transparent resize-none outline-none"
                  />
                </div>

                {/* Green submit button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-[#00A651] text-white font-bold text-lg py-3 px-6 rounded hover:bg-[#008f45] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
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
