"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { type Language, getTranslation } from "@/lib/i18n"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  const [currentLang, setCurrentLang] = useState<Language>("de")

  return (
    <div className="min-h-screen flex flex-col bg-yellow-400">
      <Header currentLang={currentLang} onLanguageChange={setCurrentLang} />

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section with Red Background */}
        <div
          className="relative bg-red-600 py-20 overflow-hidden"
          style={{
            backgroundImage:
              "url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/img_head_maior-scaled-RDav46JXwrhWO8yf91wI5nugyedvP7.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
          }}
        >
          {/* Wavy divider top - Yellow to Red */}
          <div className="absolute top-0 left-0 right-0 h-20">
            <svg
              viewBox="0 0 1200 120"
              preserveAspectRatio="none"
              className="w-full h-full"
              style={{ fill: "#FBBF24" }}
            >
              <path d="M0,40 Q300,80 600,40 T1200,40 L1200,0 L0,0 Z" />
            </svg>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              {/* Left: Logo and Text */}
              <div className="text-left">
                <h1 className="text-6xl md:text-7xl font-black text-yellow-400 leading-tight mb-4">
                  JESUS
                  <br />
                  PIZZAFAHRER
                </h1>
                <p className="text-yellow-300 text-xl font-bold">{getTranslation(currentLang, "partyService")}</p>
              </div>

              {/* Right: Welcome Card */}
              <div className="bg-white rounded-xl shadow-2xl p-10">
                <p className="text-gray-600 text-sm font-medium mb-2">{getTranslation(currentLang, "welcome")}</p>
                <h2 className="text-4xl font-bold text-green-600 mb-6">JESUS PIZZAFAHRER</h2>
                <p className="text-gray-700 text-base leading-relaxed mb-8">
                  {getTranslation(currentLang, "description")}
                </p>
                <Link href="/order" className="block">
                  <Button className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 text-lg rounded-lg">
                    {getTranslation(currentLang, "orderNow")}
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Wavy divider bottom - Red to Yellow */}
          <div className="absolute bottom-0 left-0 right-0 h-20">
            <svg
              viewBox="0 0 1200 120"
              preserveAspectRatio="none"
              className="w-full h-full"
              style={{ fill: "#FBBF24" }}
            >
              <path d="M0,80 Q300,40 600,80 T1200,80 L1200,120 L0,120 Z" />
            </svg>
          </div>
        </div>

        {/* Yellow Section with Pizza Truck */}
        <div className="bg-yellow-400 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              {/* Left: Pizza Truck Image */}
              <div className="flex justify-center">
                <div className="relative w-96 h-96">
                  <Image
                    src="/images/design-mode/Jesus-Pizzafahrer-logo2.png"
                    alt="Jesus Pizzafahrer - Pizza Delivery Truck"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
              </div>

              {/* Right: Info Card */}
              <div className="bg-white rounded-xl shadow-2xl p-10">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">{getTranslation(currentLang, "welcome")}</h3>
                <h4 className="text-3xl font-bold text-green-600 mb-6">JESUS PIZZAFAHRER</h4>
                <p className="text-gray-700 text-base leading-relaxed mb-8">
                  {getTranslation(currentLang, "description")}
                </p>
                <Link href="/order" className="block">
                  <Button className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 text-lg rounded-lg">
                    {getTranslation(currentLang, "clickHere")}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer currentLang={currentLang} />
    </div>
  )
}
