"use client"

import { type Language, getTranslation } from "@/lib/i18n"

interface FooterProps {
  currentLang: Language
}

export function Footer({ currentLang }: FooterProps) {
  return (
    <footer className="bg-red-600 border-t-4 border-yellow-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-center md:text-left mb-4 md:mb-0">
            <h3 className="text-white font-bold text-lg">Jesus Pizzafahrer</h3>
            <p className="text-yellow-300 text-sm">{getTranslation(currentLang, "partyService")}</p>
          </div>

          <div className="text-center">
            <p className="text-white text-sm">{getTranslation(currentLang, "copyright")}</p>
            <p className="text-yellow-300 text-xs">{getTranslation(currentLang, "madeWith")} by Effect Idea</p>
          </div>

          <div className="flex items-center space-x-3 mt-4 md:mt-0">
            <a
              href="#"
              className="w-10 h-10 bg-green-500 rounded flex items-center justify-center text-white hover:bg-green-600 transition font-bold"
            >
              f
            </a>
            <a
              href="#"
              className="w-10 h-10 bg-pink-500 rounded flex items-center justify-center text-white hover:bg-pink-600 transition font-bold"
            >
              ig
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
