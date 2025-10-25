"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Image from "next/image"
import type { Language } from "@/lib/i18n"

interface MenuItem {
  id: number
  name: string
  price: number
  ingredients: string
  display_order: number
}

interface PageSection {
  section_key: string
  content: string
  image_url_1?: string
  image_url_2?: string
  image_url_3?: string
}

export default function MenusPage() {
  const [currentLang, setCurrentLang] = useState<Language>("de")
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [sections, setSections] = useState<Record<string, PageSection>>({})
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchMenuData()
  }, [currentLang])

  const fetchMenuData = async () => {
    try {
      const [menuResponse, sectionsResponse] = await Promise.all([
        fetch(`/api/menu-items?lang=${currentLang}`),
        fetch(`/api/page-sections?page_slug=menus&lang=${currentLang}`),
      ])

      const menuData = await menuResponse.json()
      const sectionsData = await sectionsResponse.json()

      setMenuItems(menuData.menuItems || [])

      const sectionsMap: Record<string, PageSection> = {}
      sectionsData.sections?.forEach((section: PageSection) => {
        sectionsMap[section.section_key] = section
      })
      setSections(sectionsMap)
    } catch (error) {
      console.error("[v0] Error fetching menu data:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const getSection = (key: string, defaultValue = "") => {
    return sections[key]?.content || defaultValue
  }

  const getImage = (key: string, imageNum: number, defaultValue: string) => {
    return sections[key]?.[`image_url_${imageNum}`] || defaultValue
  }

  const heroTitle = getSection("hero_title", "MENÜS")
  const heroSubtitle = getSection("hero_subtitle", "PIZZA")
  const footerText = getSection("footer_text", "EN GUETE!")

  const heroImage1 = getImage("hero_images", 1, "/images/menus/pizz1_vertical.jpg")
  const heroImage2 = getImage("hero_images", 2, "/images/menus/pizz2_vertical.jpg")
  const heroImage3 = getImage("hero_images", 3, "/images/menus/pizz3_vertical.jpg")

  const sideImage1 = getImage("side_images", 1, "/images/menus/pizz7_vertical.jpg")
  const sideImage2 = getImage("side_images", 2, "/images/menus/pizz6_vertical.jpg")

  // Split menu items into two columns
  const midPoint = Math.ceil(menuItems.length / 2)
  const firstColumn = menuItems.slice(0, midPoint)
  const secondColumn = menuItems.slice(midPoint)

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-yellow-400">
        <Header currentLang={currentLang} onLanguageChange={setCurrentLang} />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-xl">Loading...</p>
        </div>
        <Footer currentLang={currentLang} />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-yellow-400">
      <Header currentLang={currentLang} onLanguageChange={setCurrentLang} />

      {/* Hero Section - Red Background with Pizza Pattern */}
      <section
        className="relative pt-20 pb-32 overflow-hidden"
        style={{
          backgroundImage:
            "url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/img_head_maior-scaled-RDav46JXwrhWO8yf91wI5nugyedvP7.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="container mx-auto px-4 relative z-10">
          {/* Title */}
          <div className="text-left mb-12 max-w-7xl mx-auto">
            <h2 className="text-yellow-400 text-xl md:text-2xl font-bold mb-2 text-center">{heroTitle}</h2>
            <h1 className="text-yellow-400 text-5xl md:text-7xl font-black tracking-wider text-center">
              {heroSubtitle}
            </h1>
          </div>

          {/* Hero Images - 3 vertical images */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="relative aspect-[3/4] rounded-lg overflow-hidden shadow-2xl">
              <Image src={heroImage1 || "/placeholder.svg"} alt="Pizza 1" fill className="object-cover" />
            </div>
            <div className="relative aspect-[3/4] rounded-lg overflow-hidden shadow-2xl">
              <Image src={heroImage2 || "/placeholder.svg"} alt="Pizza 2" fill className="object-cover" />
            </div>
            <div className="relative aspect-[3/4] rounded-lg overflow-hidden shadow-2xl">
              <Image src={heroImage3 || "/placeholder.svg"} alt="Pizza 3" fill className="object-cover" />
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-full" style={{ fill: "#FACC15" }}>
            <path d="M0,60 Q150,20 300,60 T600,60 T900,60 T1200,60 L1200,120 L0,120 Z" />
            <path d="M0,80 Q200,40 400,80 T800,80 T1200,80 L1200,120 L0,120 Z" opacity="0.5" />
          </svg>
        </div>
      </section>

      {/* Menu Section - Yellow Background */}
      <section className="bg-yellow-400 py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-7xl mx-auto">
            {/* Side Image 1 - Left */}
            <div className="lg:col-span-2 hidden lg:block">
              <div className="sticky top-24">
                <div className="relative aspect-[3/4] rounded-lg overflow-hidden shadow-xl">
                  <Image src={sideImage1 || "/placeholder.svg"} alt="Pizza" fill className="object-cover" />
                </div>
              </div>
            </div>

            {/* First Column - Menu Items */}
            <div className="lg:col-span-4 space-y-6">
              {firstColumn.map((item) => (
                <div key={item.id} className="space-y-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-red-700 text-lg md:text-xl font-bold whitespace-nowrap">
                      {String(item.display_order).padStart(2, "0")}. {item.name}
                    </h3>
                    <div className="flex-1 border-b-2 border-dotted border-red-700 mb-1.5" />
                    <span className="text-red-700 text-lg md:text-xl font-bold whitespace-nowrap">
                      {Number(item.price).toFixed(0)} CHF
                    </span>
                  </div>
                  {item.ingredients && <p className="text-gray-800 text-sm pl-8">{item.ingredients}</p>}
                </div>
              ))}
            </div>

            {/* Center Image */}
            <div className="lg:col-span-2 hidden lg:block">
              <div className="sticky top-24">
                <div className="relative aspect-[3/4] rounded-lg overflow-hidden shadow-xl">
                  <Image src={sideImage2 || "/placeholder.svg"} alt="Pizza preparation" fill className="object-cover" />
                </div>
              </div>
            </div>

            {/* Second Column - Menu Items */}
            <div className="lg:col-span-4 space-y-6">
              {secondColumn.map((item) => (
                <div key={item.id} className="space-y-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-red-700 text-lg md:text-xl font-bold whitespace-nowrap">
                      {String(item.display_order).padStart(2, "0")}. {item.name}
                    </h3>
                    <div className="flex-1 border-b-2 border-dotted border-red-700 mb-1.5" />
                    <span className="text-red-700 text-lg md:text-xl font-bold whitespace-nowrap">
                      {Number(item.price).toFixed(0)} CHF
                    </span>
                  </div>
                  {item.ingredients && <p className="text-gray-800 text-sm pl-8">{item.ingredients}</p>}
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Images */}
          <div className="mt-12 lg:hidden grid grid-cols-2 gap-4 max-w-2xl mx-auto">
            <div className="relative aspect-[3/4] rounded-lg overflow-hidden shadow-xl">
              <Image src={sideImage1 || "/placeholder.svg"} alt="Pizza" fill className="object-cover" />
            </div>
            <div className="relative aspect-[3/4] rounded-lg overflow-hidden shadow-xl">
              <Image src={sideImage2 || "/placeholder.svg"} alt="Pizza preparation" fill className="object-cover" />
            </div>
          </div>

          {/* Footer Text */}
          <div className="text-center mt-16">
            <h2 className="text-red-700 text-5xl md:text-7xl font-black tracking-wider">{footerText}</h2>
          </div>
        </div>
      </section>

      <Footer currentLang={currentLang} />
    </div>
  )
}
