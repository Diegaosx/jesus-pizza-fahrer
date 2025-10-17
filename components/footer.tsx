"use client"

import { type Language, getTranslation } from "@/lib/i18n"
import Image from "next/image"
import { Facebook, Instagram } from "lucide-react"
import Link from "next/link"

interface FooterProps {
  currentLang: Language
}

export function Footer({ currentLang }: FooterProps) {
  const menuItems = [
    { label: "Startseite", href: "/" },
    { label: "Menüs", href: "/order" },
    { label: "Standorte", href: "/" },
    { label: "Kontakt", href: "/" },
    { label: "Kurier", href: "/" },
  ]

  return (
    <footer>
      {/* Wave divider */}
      <div className="relative h-12 bg-yellow-400">
        <svg viewBox="0 0 1200 120" className="w-full h-full" style={{ fill: "#DC2626" }} preserveAspectRatio="none">
          <path d="M0,40 Q300,80 600,40 T1200,40 L1200,0 L0,0 Z" />
        </svg>
      </div>

      {/* Main footer content */}
      <div
        className="bg-red-600 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/design-mode/img_head_maior-scaled.jpg')",
        }}
      >
        {/* Top section: Logo | Menu | Social Icons */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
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
            <div className="flex flex-wrap justify-center gap-6">
              {menuItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`text-sm font-semibold transition ${
                    item.label === "Kontakt"
                      ? "bg-white text-red-600 px-4 py-2 rounded"
                      : "text-yellow-300 hover:text-yellow-200"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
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

      {/* Copyright section - Bottom */}
      <div className="bg-yellow-400 border-b-4 border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <p className="text-center text-sm font-semibold text-gray-800">
            {getTranslation(currentLang, "copyright")} ♥ {getTranslation(currentLang, "madeWith")} by Effect Idea
          </p>
        </div>
      </div>
    </footer>
  )
}
