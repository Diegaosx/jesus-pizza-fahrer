"use client"

import { type Language, getTranslation } from "@/lib/i18n"
import Image from "next/image"
import { Facebook, Instagram } from "lucide-react"

interface FooterProps {
  currentLang: Language
}

export function Footer({ currentLang }: FooterProps) {
  return (
    <footer>
      <div className="relative h-12 bg-yellow-400">
        <svg viewBox="0 0 1200 120" className="w-full h-full" style={{ fill: "#DC2626" }} preserveAspectRatio="none">
          <path d="M0,40 Q300,80 600,40 T1200,40 L1200,0 L0,0 Z" />
        </svg>
      </div>

      <div
        className="bg-red-600 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/design-mode/img_head_maior-scaled.jpg')",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-left mb-4 md:mb-0">
              <div className="relative w-32 h-20">
                <Image
                  src="/images/design-mode/pizzeirooooooooo.png"
                  alt="Jesus Pizzafahrer"
                  fill
                  className="object-contain"
                />
              </div>
            </div>

            <div className="text-center">
              <p className="text-white text-sm">{getTranslation(currentLang, "copyright")}</p>
              <p className="text-yellow-300 text-xs">{getTranslation(currentLang, "madeWith")} by Effect Idea</p>
            </div>

            <div className="flex items-center space-x-3 mt-4 md:mt-0">
              <a
                href="https://www.facebook.com/JesusPizzafahrer/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-green-500 rounded flex items-center justify-center text-white hover:bg-green-600 transition"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://www.instagram.com/jesuspizzafahrer/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-pink-500 rounded flex items-center justify-center text-white hover:bg-pink-600 transition"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
