"use client"
import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram } from "lucide-react"
import { usePathname } from "next/navigation"
import type { Language } from "@/lib/i18n"

interface HeaderProps {
  currentLang: Language
  onLanguageChange: (lang: Language) => void
}

export function Header({ currentLang, onLanguageChange }: HeaderProps) {
  const pathname = usePathname()

  const navItems = [
    { label: "Startseite", href: "/", langs: { de: "Startseite", en: "Home", pt: "Início" } },
    { label: "Menüs", href: "/menus", langs: { de: "Menüs", en: "Menu", pt: "Cardápio" } },
    { label: "Standorte", href: "/standorte", langs: { de: "Standorte", en: "Locations", pt: "Locais" } },
    { label: "Kontakt", href: "/kontakt", langs: { de: "Kontakt", en: "Contact", pt: "Contato" } },
    { label: "Kurier", href: "/order", langs: { de: "Kurier", en: "Courier", pt: "Entrega" } },
  ]

  return (
    <header className="bg-yellow-400 border-red-600 border-b-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-32">
          <Link href="/" className="flex items-center space-x-2 flex-shrink-0">
            <div className="relative w-48 h-48">
              <Image
                src="/images/design-mode/pizzeirooooooooo.png"
                alt="Jesus Pizzafahrer"
                fill
                className="object-contain"
                priority
              />
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`px-4 py-2 text-lg font-semibold rounded transition ${
                    isActive ? "bg-white text-green-600" : "text-green-600 hover:bg-green-600 hover:text-white"
                  }`}
                >
                  {item.langs[currentLang]}
                </Link>
              )
            })}
          </nav>

          {/* Language Switcher & Social */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-1 bg-white rounded-lg p-1">
              {(["de", "en", "pt"] as Language[]).map((lang) => (
                <button
                  key={lang}
                  onClick={() => onLanguageChange(lang)}
                  className={`px-2 py-1 text-xs font-bold rounded transition ${
                    currentLang === lang ? "bg-red-600 text-white" : "bg-transparent text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>

            <div className="hidden md:flex items-center space-x-2">
              <a
                href="https://www.facebook.com/JesusPizzafahrer/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-green-500 rounded flex items-center justify-center text-white hover:bg-green-600 transition"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://www.instagram.com/jesuspizzafahrer/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-pink-500 rounded flex items-center justify-center text-white hover:bg-pink-600 transition"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
