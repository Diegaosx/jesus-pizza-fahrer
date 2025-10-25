"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { type AdminLanguage, adminTranslations } from "@/lib/admin-i18n"

interface AdminLanguageContextType {
  language: AdminLanguage
  setLanguage: (lang: AdminLanguage) => void
  t: (key: string) => string
}

const AdminLanguageContext = createContext<AdminLanguageContextType | undefined>(undefined)

export function AdminLanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<AdminLanguage>("de")

  // Load language from localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedLang = localStorage.getItem("adminLanguage") as AdminLanguage
      if (savedLang && ["de", "en", "pt"].includes(savedLang)) {
        setLanguageState(savedLang)
      }
    }
  }, [])

  // Save language to localStorage when it changes
  const setLanguage = (lang: AdminLanguage) => {
    setLanguageState(lang)
    if (typeof window !== "undefined") {
      localStorage.setItem("adminLanguage", lang)
    }
  }

  const t = (key: string): string => {
    const keys = key.split(".")
    let value: any = adminTranslations[language]

    for (const k of keys) {
      if (value && typeof value === "object" && k in value) {
        value = value[k]
      } else {
        console.warn(`Translation key not found: ${key}`)
        return key
      }
    }

    return typeof value === "string" ? value : key
  }

  return <AdminLanguageContext.Provider value={{ language, setLanguage, t }}>{children}</AdminLanguageContext.Provider>
}

export function useAdminLanguage() {
  const context = useContext(AdminLanguageContext)
  if (context === undefined) {
    throw new Error("useAdminLanguage must be used within AdminLanguageProvider")
  }
  return context
}
