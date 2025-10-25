"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Image from "next/image"
import type { Language } from "@/lib/i18n"

interface MenuItem {
  id: number
  item_number: number
  name: string
  price: number
  currency: string
  ingredients: string
}

interface PageSection {
  section_key: string
  content_text: string | null
  image_url_1: string | null
  image_url_2: string | null
  image_url_3: string | null
}

export default function MenusPage() {
  const [currentLang, setCurrentLang] = useState<Language>("de")
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [sections, setSections] = useState<PageSection[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchMenuData()
  }, [])

  const fetchMenuData = async () => {
    try {
      const [menuResponse, sectionsResponse] = await Promise.all([
        fetch("/api/menu-items"),
        fetch("/api/page-sections?page_slug=menus"),
      ])

      const menuData = await menuResponse.json()
      const sectionsData = await sectionsResponse.json()

      setMenuItems(menuData.menuItems || [])
      setSections(sectionsData.sections || [])
    } catch (error) {
      console.error("Error fetching menu data:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const heroTitle = sections.find((s) => s.section_key === "hero_title")?.content_text || "MENÜS"
  const heroSubtitle = sections.find((s) => s.section_key === "hero_subtitle")?.content_text || "PIZZA"
  const footerText = sections.find((s) => s.section_key === "footer_text")?.content_text || "EN GUETE!"

  const heroImages = sections.find((s) => s.section_key === "hero_images")
  const sideImages = sections.find((s) => s.section_key === "side_images")

  // Default images if not set in database
  const defaultHeroImages = [
    "/images/menus/pizz1_vertical.jpg",
    "/images/menus/pizz2_vertical.jpg",
    "/images/menus/pizz3_vertical.jpg",
  ]

  const defaultSideImages = [
    "/images/menus/pizz4_vertical.jpg",
    "/images/menus/pizz6_vertical.jpg",
    "/images/menus/pizz7_vertical.jpg",
  ]

  const heroImageUrls = [
    heroImages?.image_url_1 || defaultHeroImages[0],
    heroImages?.image_url_2 || defaultHeroImages[1],
    heroImages?.image_url_3 || defaultHeroImages[2],
  ]

  const sideImageUrls = [
    sideImages?.image_url_1 || defaultSideImages[0],
    sideImages?.image_url_2 || defaultSideImages[1],
    sideImages?.image_url_3 || defaultSideImages[2],
  ]

  // Split menu items into two columns
  const midPoint = Math.ceil(menuItems.length / 2)
  const firstColumn = menuItems.slice(0, midPoint)
  const secondColumn = menuItems.slice(midPoint)

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header currentLang={currentLang} onLanguageChange={setCurrentLang} />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-xl">Loading...</p>
        </div>
        <Footer currentLang={currentLang} />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header currentLang={currentLang} onLanguageChange={setCurrentLang} />

      {/* Hero Section - Red Background */}
      <section className="relative bg-[#C41E3A] pt-20 pb-32 overflow-hidden">
        {/* Decorative Pizza Pattern Background */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23000000' fillOpacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        <div className="container mx-auto px-4 relative z-10">
          {/* Title */}
          <div className="text-center mb-12">
            <h2 className="text-[#FFD700] text-2xl md:text-3xl font-bold mb-2">{heroTitle}</h2>
            <h1 className="text-[#FFD700] text-6xl md:text-8xl font-black tracking-wider">{heroSubtitle}</h1>
          </div>

          {/* Hero Images - 3 vertical images */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {heroImageUrls.map((url, index) => (
              <div key={index} className="relative aspect-[3/4] rounded-lg overflow-hidden shadow-2xl">
                <Image src={url || "/placeholder.svg"} alt={`Pizza ${index + 1}`} fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path
              d="M0 0C240 40 480 80 720 80C960 80 1200 40 1440 0V120H0V0Z"
              fill="#FFD700"
              className="drop-shadow-lg"
            />
          </svg>
        </div>
      </section>

      {/* Menu Section - Yellow Background */}
      <section className="bg-[#FFD700] py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-7xl mx-auto">
            {/* First Column - Menu Items */}
            <div className="lg:col-span-5 space-y-6">
              {firstColumn.map((item) => (
                <div key={item.id} className="space-y-1">
                  <div className="flex items-baseline justify-between">
                    <h3 className="text-[#C41E3A] text-xl font-bold">
                      {String(item.item_number).padStart(2, "0")}. {item.name}
                    </h3>
                    <div className="flex-1 mx-3 border-b-2 border-dotted border-[#C41E3A] mb-1" />
                    <span className="text-[#C41E3A] text-xl font-bold whitespace-nowrap">
                      {item.price.toFixed(2)} {item.currency}
                    </span>
                  </div>
                  <p className="text-gray-800 text-sm pl-8">{item.ingredients}</p>
                </div>
              ))}
            </div>

            {/* Side Image 1 */}
            <div className="lg:col-span-2 hidden lg:block">
              <div className="sticky top-24">
                <div className="relative aspect-[3/4] rounded-lg overflow-hidden shadow-xl">
                  <Image
                    src={sideImageUrls[0] || "/placeholder.svg"}
                    alt="Pizza preparation"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Second Column - Menu Items */}
            <div className="lg:col-span-5 space-y-6">
              {secondColumn.map((item) => (
                <div key={item.id} className="space-y-1">
                  <div className="flex items-baseline justify-between">
                    <h3 className="text-[#C41E3A] text-xl font-bold">
                      {String(item.item_number).padStart(2, "0")}. {item.name}
                    </h3>
                    <div className="flex-1 mx-3 border-b-2 border-dotted border-[#C41E3A] mb-1" />
                    <span className="text-[#C41E3A] text-xl font-bold whitespace-nowrap">
                      {item.price.toFixed(2)} {item.currency}
                    </span>
                  </div>
                  <p className="text-gray-800 text-sm pl-8">{item.ingredients}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Additional Side Images - Mobile */}
          <div className="grid grid-cols-2 gap-4 mt-12 lg:hidden">
            {sideImageUrls.slice(0, 2).map((url, index) => (
              <div key={index} className="relative aspect-[3/4] rounded-lg overflow-hidden shadow-xl">
                <Image src={url || "/placeholder.svg"} alt={`Pizza ${index + 1}`} fill className="object-cover" />
              </div>
            ))}
          </div>

          {/* Footer Text */}
          <div className="text-center mt-16">
            <h2 className="text-[#C41E3A] text-5xl md:text-7xl font-black tracking-wider">{footerText}</h2>
          </div>
        </div>
      </section>

      <Footer currentLang={currentLang} />
    </div>
  )
}
