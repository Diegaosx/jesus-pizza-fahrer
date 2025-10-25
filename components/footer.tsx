"use client"

import type { Language } from "@/lib/i18n"
import Image from "next/image"
import { Facebook, Instagram } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"

interface FooterProps {
  currentLang: Language
}

export function Footer({ currentLang }: FooterProps) {
  const pathname = usePathname()
  const [copyright, setCopyright] = useState("© 2025 Jesus Pizzafahrer. Alle Rechte vorbehalten.")

  useEffect(() => {
    const fetchCopyright = async () => {
      try {
        const response = await fetch("/api/settings")
        if (response.ok) {
          const settings = await response.json()
          if (settings.copyright_text) {
            setCopyright(settings.copyright_text)
          }
        }
      } catch (error) {
        console.error("[v0] Error fetching copyright:", error)
      }
    }
    fetchCopyright()
  }, [])

  const menuItems = [
    { label: "Startseite", href: "/" },
    { label: "Menüs", href: "/menus" },
    { label: "Standorte", href: "/standorte" },
    { label: "Kontakt", href: "/kontakt" },
    { label: "Kurier", href: "/order" },
  ]

  return (
    <footer>
      {/* Main footer content with background pattern */}
      <div
        className="relative bg-red-600 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/pizza-pattern-bg.jpg')",
        }}
      >
        {/* Wave divider at top - using overflow to show background through */}
        <div className="absolute top-0 left-0 right-0 h-12 -translate-y-full">
          <svg viewBox="0 0 1200 120" className="w-full h-full" preserveAspectRatio="none">
            <defs>
              <pattern id="pizzaPattern" x="0" y="0" width="100%" height="100%" patternUnits="userSpaceOnUse">
                <image
                  href="/images/pizza-pattern-bg.jpg"
                  x="0"
                  y="0"
                  width="1200"
                  height="120"
                  preserveAspectRatio="xMidYMid slice"
                />
              </pattern>
            </defs>
            <path d="M0,80 Q300,40 600,80 T1200,80 L1200,120 L0,120 Z" fill="url(#pizzaPattern)" />
          </svg>
        </div>

        {/* Top section: Logo | Menu | Social Icons */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-16">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            {/* Logo - Left */}
            <div className="flex-shrink-0">
              <div className="relative w-40 h-32">
                <Image
                  src="/images/design-mode/pizzeirooooooooo.png"
                  alt="Jesus Pizzafahrer"
                  fill
                  className="object-contain"
                />
              </div>
            </div>

            {/* Menu - Center */}
            <div className="flex flex-wrap justify-center gap-3">
              {menuItems.map((item) => {
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`px-4 py-2 text-sm font-semibold rounded transition ${
                      isActive ? "bg-white text-green-600" : "text-white hover:bg-green-600 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                )
              })}
            </div>

            {/* Social Icons - Right */}
            <div className="flex items-center space-x-3">
              <a
                href="https://www.facebook.com/JesusPizzafahrer/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-green-500 rounded flex items-center justify-center text-white hover:bg-green-600 transition"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://www.instagram.com/jesuspizzafahrer/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-pink-500 rounded flex items-center justify-center text-white hover:bg-pink-600 transition"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-yellow-400 border-b-4 border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <p className="text-center text-sm font-semibold text-gray-800">{copyright}</p>
        </div>
      </div>
    </footer>
  )
}
