"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { Button } from "@/components/ui/button"
import type { Language } from "@/lib/i18n"
import { MessageCircle } from "lucide-react"

interface Location {
  id: number
  day_order: number
  day_key: string
  title_de: string
  title_en: string
  title_pt: string
  address: string
  location_de: string
  location_en: string
  location_pt: string
  hours_de: string
  hours_en: string
  hours_pt: string
  whatsapp_number: string
  whatsapp_text_de: string
  whatsapp_text_en: string
  whatsapp_text_pt: string
  button_text_de: string
  button_text_en: string
  button_text_pt: string
  map_embed_url: string
  background_color: string
  is_active: boolean
}

interface PageContent {
  content_de: string
  content_en: string
  content_pt: string
}

export default function StandortePage() {
  const [currentLang, setCurrentLang] = useState<Language>("de")
  const [locations, setLocations] = useState<Location[]>([])
  const [subtitle, setSubtitle] = useState<PageContent | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      try {
        // Fetch locations
        const locationsRes = await fetch("/api/locations")
        const locationsData = await locationsRes.json()
        if (Array.isArray(locationsData)) {
          setLocations(locationsData)
        } else {
          console.error("[v0] Locations data is not an array:", locationsData)
          setLocations([])
        }

        // Fetch subtitle
        const subtitleRes = await fetch("/api/page-content?page_key=standorte&section_key=subtitle")
        const subtitleData = await subtitleRes.json()
        setSubtitle(subtitleData)
      } catch (error) {
        console.error("[v0] Error fetching data:", error)
        setLocations([])
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const getTranslation = (obj: any, field: string) => {
    const key = `${field}_${currentLang}` as keyof typeof obj
    return obj[key] || obj[`${field}_de`]
  }

  const handleWhatsAppClick = (location: Location) => {
    const text = getTranslation(location, "whatsapp_text")
    const url = `https://wa.me/${location.whatsapp_number.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(text)}`
    window.open(url, "_blank")
  }

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header currentLang={currentLang} onLanguageChange={setCurrentLang} />
        <PageHero title="STANDORTE" />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-lg">Laden...</p>
        </main>
        <Footer currentLang={currentLang} />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header currentLang={currentLang} onLanguageChange={setCurrentLang} />
      <PageHero title="STANDORTE" />

      <main className="flex-1">
        {/* Subtitle */}
        {subtitle && (
          <div className="bg-white py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800">
                {getTranslation(subtitle, "content")}
              </h2>
            </div>
          </div>
        )}

        {/* Locations */}
        {locations.map((location) => (
          <section
            key={location.id}
            className={`py-12 ${location.background_color === "yellow" ? "bg-yellow-400" : "bg-green-500"}`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                {/* Left: Info */}
                <div className="space-y-4">
                  <h3 className="text-4xl md:text-5xl font-bold text-gray-900">{getTranslation(location, "title")}</h3>
                  <p className="text-lg font-semibold text-gray-800">{location.address}</p>
                  <p className="text-lg text-gray-800">{getTranslation(location, "location")}</p>
                  <p className="text-lg text-gray-800">{getTranslation(location, "hours")}</p>
                  <Button
                    onClick={() => handleWhatsAppClick(location)}
                    className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg"
                  >
                    <MessageCircle className="mr-2 h-5 w-5" />
                    {getTranslation(location, "button_text")}
                  </Button>
                </div>

                {/* Right: Map */}
                <div className="h-[400px] rounded-lg overflow-hidden shadow-lg">
                  <iframe
                    src={location.map_embed_url}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </section>
        ))}
      </main>

      <Footer currentLang={currentLang} />
    </div>
  )
}
