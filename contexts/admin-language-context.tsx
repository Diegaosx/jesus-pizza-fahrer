"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { AdminLanguage } from "@/lib/admin-i18n"

interface AdminLanguageContextType {
  language: AdminLanguage
  setLanguage: (lang: AdminLanguage) => void
}

const AdminLanguageContext = createContext<AdminLanguageContextType | undefined>(undefined)

export function AdminLanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<AdminLanguage>("de")

  // Load language from localStorage on mount
  useEffect(() => {
    const savedLang = localStorage.getItem("adminLanguage") as AdminLanguage
    if (savedLang && ["de", "en", "pt"].includes(savedLang)) {
      setLanguageState(savedLang)
    }
  }, [])

  // Save language to localStorage when it changes
  const setLanguage = (lang: AdminLanguage) => {
    setLanguageState(lang)
    localStorage.setItem("adminLanguage", lang)
  }

  return <AdminLanguageContext.Provider value={{ language, setLanguage }}>{children}</AdminLanguageContext.Provider>
}

export function useAdminLanguage() {
  const context = useContext(AdminLanguageContext)
  if (context === undefined) {
    throw new Error("useAdminLanguage must be used within AdminLanguageProvider")
  }
  return context
}
