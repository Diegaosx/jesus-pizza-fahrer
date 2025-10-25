"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import type { Language } from "@/lib/i18n"
import { Mail, Phone, MapPin } from "lucide-react"

export default function KontaktPage() {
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
            <h1 className="text-5xl md:text-7xl font-bold text-yellow-400 mb-4">KONTAKT</h1>
            <p className="text-xl md:text-2xl text-white font-semibold">Nehmen Sie Kontakt mit uns auf</p>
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
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {/* Phone */}
              <div className="bg-white rounded-lg p-6 text-center shadow-lg">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-bold text-red-600 mb-2">Telefon</h3>
                <p className="text-gray-800">+41 XX XXX XX XX</p>
              </div>

              {/* Email */}
              <div className="bg-white rounded-lg p-6 text-center shadow-lg">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-bold text-red-600 mb-2">E-Mail</h3>
                <p className="text-gray-800">info@jesuspizzafahrer.ch</p>
              </div>

              {/* Address */}
              <div className="bg-white rounded-lg p-6 text-center shadow-lg">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-bold text-red-600 mb-2">Adresse</h3>
                <p className="text-gray-800">Schweiz</p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-3xl font-bold text-red-600 mb-6 text-center">Schreiben Sie uns</h2>
              <form className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent"
                    placeholder="Ihr Name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">
                    E-Mail
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent"
                    placeholder="ihre@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-1">
                    Nachricht
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent"
                    placeholder="Ihre Nachricht..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-green-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-green-700 transition"
                >
                  Nachricht senden
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer currentLang={currentLang} />
    </div>
  )
}
