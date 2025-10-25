"use client"

import { ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { type Language, getTranslation } from "@/lib/i18n"
import { useRouter } from "next/navigation"

interface CartBottomBarProps {
  itemCount: number
  total: number
  currentLang: Language
}

export function CartBottomBar({ itemCount, total, currentLang }: CartBottomBarProps) {
  const router = useRouter()

  if (itemCount === 0) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-gray-200 shadow-lg z-50 lg:hidden">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <ShoppingCart className="h-6 w-6 text-gray-700" />
              <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full flex items-center justify-center bg-red-600 text-white text-xs p-0">
                {itemCount}
              </Badge>
            </div>
            <div>
              <p className="text-xs text-gray-600">{getTranslation(currentLang, "total")}</p>
              <p className="text-lg font-bold text-gray-900">CHF {total.toFixed(2)}</p>
            </div>
          </div>
          <Button
            onClick={() => router.push("/cart")}
            className="bg-green-600 hover:bg-green-700 text-white font-bold px-6"
            size="lg"
          >
            {getTranslation(currentLang, "viewCart")}
          </Button>
        </div>
      </div>
    </div>
  )
}
