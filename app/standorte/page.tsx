"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import type { Language } from "@/lib/i18n"

export default function StandortePage() {
  const [currentLang, setCurrentLang] = useState<Language>("de")

  return (
    <div className="min-h-screen flex flex-col">
      <Header currentLang={currentLang} onLanguageChange={setCurrentLang} />

      {/* Hero Section */}
      <PageHero title="STANDORTE" />

      <main className="flex-1 bg-yellow-400 pt-24 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-red-600 mb-8">Wo Sie uns finden</h2>
            <p className="text-lg text-gray-800 max-w-3xl mx-auto">
              Informationen zu unseren Standorten werden in Kürze verfügbar sein.
            </p>
          </div>
        </div>
      </main>

      <Footer currentLang={currentLang} />
    </div>
  )
}
