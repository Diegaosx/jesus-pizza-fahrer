"use client"

import type React from "react"

import { AdminLanguageProvider } from "@/contexts/admin-language-context"

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <AdminLanguageProvider>{children}</AdminLanguageProvider>
}
