"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { type Language, getTranslation } from "@/lib/i18n"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Plus, Minus, MessageCircle, Trash2, ArrowLeft } from "lucide-react"
import { CheckoutDialog } from "@/components/checkout-dialog"

interface CartItem {
  id: number
  name: { de: string; en: string; pt: string }
  price: number
  quantity: number
}

export default function CartPage() {
  const router = useRouter()
  const [currentLang, setCurrentLang] = useState<Language>("de")
  const [cart, setCart] = useState<CartItem[]>([])
  const [showCheckout, setShowCheckout] = useState(false)

  useEffect(() => {
    const savedCart = localStorage.getItem("cart")
    if (savedCart) {
      setCart(JSON.parse(savedCart))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart))
  }, [cart])

  const addToCart = (item: CartItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id)
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i))
      }
      return [...prev, { ...item, quantity: 1 }]
    })
  }

  const removeFromCart = (productId: number) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === productId)
      if (existing && existing.quantity > 1) {
        return prev.map((item) => (item.id === productId ? { ...item, quantity: item.quantity - 1 } : item))
      }
      return prev.filter((item) => item.id !== productId)
    })
  }

  const deleteFromCart = (productId: number) => {
    setCart((prev) => prev.filter((item) => item.id !== productId))
  }

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  const handleCheckoutComplete = (orderNumber: string) => {
    setCart([])
    localStorage.removeItem("cart")
  }

  const handleOpenCheckout = () => {
    if (cart.length === 0) return
    setShowCheckout(true)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header currentLang={currentLang} onLanguageChange={setCurrentLang} />

      <div
        className="relative bg-red-600 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/pizza-pattern-bg.jpg')",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-6xl md:text-7xl font-bold text-white tracking-wider">
            {getTranslation(currentLang, "cart").toUpperCase()}
          </h1>
        </div>

        <div className="absolute bottom-0 left-0 right-0 translate-y-full">
          <svg viewBox="0 0 1200 120" className="w-full h-24" preserveAspectRatio="none">
            <defs>
              <pattern id="heroPattern" x="0" y="0" width="100%" height="100%" patternUnits="userSpaceOnUse">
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
            <path d="M0,40 Q300,0 600,40 T1200,40 L1200,0 L0,0 Z" fill="url(#heroPattern)" />
          </svg>
        </div>
      </div>

      <main className="flex-1 bg-yellow-400 pt-24 pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Button
            variant="ghost"
            onClick={() => router.push("/order")}
            className="mb-6 text-gray-700 hover:text-gray-900"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            {getTranslation(currentLang, "backToMenu")}
          </Button>

          {cart.length === 0 ? (
            <Card className="p-12 text-center">
              <p className="text-gray-500 text-lg mb-6">{getTranslation(currentLang, "emptyCart")}</p>
              <Button onClick={() => router.push("/order")} className="bg-green-600 hover:bg-green-700">
                {getTranslation(currentLang, "backToMenu")}
              </Button>
            </Card>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <Card key={item.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="font-bold text-lg">{item.name[currentLang]}</h3>
                        <p className="text-gray-600">CHF {item.price.toFixed(2)}</p>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => removeFromCart(item.id)}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="w-8 text-center font-bold">{item.quantity}</span>
                          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => addToCart(item)}>
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>

                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-red-600 hover:text-red-700 hover:bg-red-50"
                          onClick={() => deleteFromCart(item.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="mt-2 text-right">
                      <span className="text-sm text-gray-600">{getTranslation(currentLang, "subtotal")}: </span>
                      <span className="font-bold">CHF {(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}

              <Card className="bg-white border-2 border-gray-300">
                <CardContent className="p-6">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xl font-bold">{getTranslation(currentLang, "total")}:</span>
                    <span className="text-3xl font-bold text-green-600">CHF {getTotalPrice().toFixed(2)}</span>
                  </div>
                  <Button
                    onClick={handleOpenCheckout}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-bold"
                    size="lg"
                  >
                    <MessageCircle className="h-5 w-5 mr-2" />
                    {getTranslation(currentLang, "sendViaWhatsApp")}
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>

      <Footer currentLang={currentLang} />

      <CheckoutDialog
        open={showCheckout}
        onOpenChange={setShowCheckout}
        cartItems={cart.map((item) => ({
          id: item.id,
          name: item.name[currentLang],
          price: item.price,
          quantity: item.quantity,
        }))}
        total={getTotalPrice()}
        onCheckoutComplete={handleCheckoutComplete}
        currentLang={currentLang}
      />
    </div>
  )
}
