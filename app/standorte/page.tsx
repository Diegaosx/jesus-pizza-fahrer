"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import type { Language } from "@/lib/i18n"

export default function StandortePage() {
  const [currentLang, setCurrentLang] = useState<Language>("de")

  return (
    <div className="min-h-screen flex flex-col">
      <Header currentLang={currentLang} onLanguageChange={setCurrentLang} />

      <main className="flex-1">
        {/* Hero Section */}
        <section
          className="relative bg-red-600 bg-cover bg-center py-24"
          style={{
            backgroundImage: "url('/images/img_head_maior-scaled.jpg')",
          }}
        >
          <div className="absolute inset-0 bg-red-600/70" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-yellow-400 mb-4">STANDORTE</h1>
            <p className="text-xl md:text-2xl text-white font-semibold">Unsere Locations</p>
          </div>

          {/* Wave divider */}
          <div className="absolute bottom-0 left-0 right-0 translate-y-full">
            <svg viewBox="0 0 1200 120" className="w-full h-24" preserveAspectRatio="none">
              <path d="M0,60 Q150,20 300,60 T600,60 T900,60 T1200,60 L1200,0 L0,0 Z" fill="#dc2626" opacity="0.8" />
              <path d="M0,70 Q200,30 400,70 T800,70 T1200,70 L1200,0 L0,0 Z" fill="#dc2626" opacity="0.6" />
              <path d="M0,80 Q250,40 500,80 T1000,80 T1200,80 L1200,0 L0,0 Z" fill="#dc2626" />
            </svg>
          </div>
        </section>

        {/* Content Section */}
        <section className="bg-yellow-400 py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-red-600 mb-8">Wo Sie uns finden</h2>
              <p className="text-lg text-gray-800 max-w-3xl mx-auto">
                Informationen zu unseren Standorten werden in Kürze verfügbar sein.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer currentLang={currentLang} />
    </div>
  )
}
