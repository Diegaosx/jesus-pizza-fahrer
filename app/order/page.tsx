"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { type Language, getTranslation } from "@/lib/i18n"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, Minus, MessageCircle } from "lucide-react"

interface Pizza {
  id: number
  name: { de: string; en: string; pt: string }
  price: number
  image: string
  description: { de: string; en: string; pt: string }
}

interface CartItem extends Pizza {
  quantity: number
}

const pizzas: Pizza[] = [
  {
    id: 1,
    name: { de: "Margherita", en: "Margherita", pt: "Margherita" },
    price: 12.99,
    image: "/placeholder.svg?height=300&width=300",
    description: {
      de: "Klassische Pizza mit Tomaten, Mozzarella und Basilikum",
      en: "Classic pizza with tomatoes, mozzarella and basil",
      pt: "Pizza clássica com tomates, mozzarela e manjericão",
    },
  },
  {
    id: 2,
    name: { de: "Pepperoni", en: "Pepperoni", pt: "Pepperoni" },
    price: 14.99,
    image: "/placeholder.svg?height=300&width=300",
    description: {
      de: "Pizza mit Tomaten, Mozzarella und Pepperoni",
      en: "Pizza with tomatoes, mozzarella and pepperoni",
      pt: "Pizza com tomates, mozzarela e pepperoni",
    },
  },
  {
    id: 3,
    name: { de: "Quattro Formaggi", en: "Four Cheese", pt: "Quatro Queijos" },
    price: 15.99,
    image: "/placeholder.svg?height=300&width=300",
    description: {
      de: "Pizza mit vier verschiedenen Käsesorten",
      en: "Pizza with four different types of cheese",
      pt: "Pizza com quatro tipos diferentes de queijo",
    },
  },
  {
    id: 4,
    name: { de: "Vegetarisch", en: "Vegetarian", pt: "Vegetariana" },
    price: 13.99,
    image: "/placeholder.svg?height=300&width=300",
    description: {
      de: "Pizza mit frischem Gemüse und Mozzarella",
      en: "Pizza with fresh vegetables and mozzarella",
      pt: "Pizza com vegetais frescos e mozzarela",
    },
  },
  {
    id: 5,
    name: { de: "Hawaiianisch", en: "Hawaiian", pt: "Havaiana" },
    price: 14.99,
    image: "/placeholder.svg?height=300&width=300",
    description: {
      de: "Pizza mit Schinken, Ananas und Mozzarella",
      en: "Pizza with ham, pineapple and mozzarella",
      pt: "Pizza com presunto, abacaxi e mozzarela",
    },
  },
  {
    id: 6,
    name: { de: "Spezial", en: "Special", pt: "Especial" },
    price: 16.99,
    image: "/placeholder.svg?height=300&width=300",
    description: {
      de: "Unsere Spezialität mit Fleisch und Gemüse",
      en: "Our specialty with meat and vegetables",
      pt: "Nossa especialidade com carne e vegetais",
    },
  },
]

export default function OrderPage() {
  const [currentLang, setCurrentLang] = useState<Language>("de")
  const [cart, setCart] = useState<CartItem[]>([])
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent))
    }
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  const addToCart = (pizza: Pizza) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === pizza.id)
      if (existing) {
        return prev.map((item) => (item.id === pizza.id ? { ...item, quantity: item.quantity + 1 } : item))
      }
      return [...prev, { ...pizza, quantity: 1 }]
    })
  }

  const removeFromCart = (pizzaId: number) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === pizzaId)
      if (existing && existing.quantity > 1) {
        return prev.map((item) => (item.id === pizzaId ? { ...item, quantity: item.quantity - 1 } : item))
      }
      return prev.filter((item) => item.id !== pizzaId)
    })
  }

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0)
  }

  const generateWhatsAppMessage = () => {
    if (cart.length === 0) return ""

    let message = "Hallo! Ich möchte folgende Pizzas bestellen:\n\n"

    cart.forEach((item, index) => {
      message += `${index + 1}. ${item.name[currentLang]}\n`
      message += `   Menge: ${item.quantity}\n`
      message += `   Preis pro Stück: CHF ${item.price.toFixed(2)}\n`
      message += `   Zwischensumme: CHF ${(item.price * item.quantity).toFixed(2)}\n\n`
    })

    message += `Gesamtbetrag: CHF ${getTotalPrice().toFixed(2)}\n\n`
    message += "Bitte bestätigen Sie meine Bestellung!"

    return encodeURIComponent(message)
  }

  const sendWhatsAppMessage = () => {
    const phoneNumber = "41765931127"
    const message = generateWhatsAppMessage()
    const baseUrl = isMobile ? "https://api.whatsapp.com" : "https://web.whatsapp.com"
    const whatsappUrl = `${baseUrl}/send/?phone=${phoneNumber}&text=${message}&type=phone_number&app_absent=0`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <div className="min-h-screen flex flex-col bg-yellow-400">
      <Header currentLang={currentLang} onLanguageChange={setCurrentLang} />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-6">
          <div className="flex-1">
            <h1 className="text-4xl font-bold text-gray-800 mb-8">{getTranslation(currentLang, "products")}</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
              {pizzas.map((pizza) => (
                <Card key={pizza.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative h-48 bg-gray-200">
                    <Image
                      src={pizza.image || "/placeholder.svg"}
                      alt={pizza.name[currentLang]}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <CardHeader>
                    <CardTitle className="text-lg">{pizza.name[currentLang]}</CardTitle>
                  </CardHeader>

                  <CardContent>
                    <p className="text-gray-600 text-sm mb-4">{pizza.description[currentLang]}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-red-600">CHF {pizza.price.toFixed(2)}</span>
                      <Button onClick={() => addToCart(pizza)} className="bg-green-600 hover:bg-green-700 text-white">
                        <Plus className="h-4 w-4 mr-1" />
                        {getTranslation(currentLang, "addToCart")}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="hidden lg:block w-96 flex-shrink-0">
            <div className="sticky top-8 bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">{getTranslation(currentLang, "cart")}</h2>
                {getTotalItems() > 0 && (
                  <Badge className="h-8 w-8 rounded-full flex items-center justify-center bg-red-600 text-white">
                    {getTotalItems()}
                  </Badge>
                )}
              </div>

              <div className="space-y-4 max-h-[calc(100vh-300px)] overflow-y-auto">
                {cart.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-gray-500">{getTranslation(currentLang, "emptyCart")}</p>
                  </div>
                ) : (
                  <>
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center space-x-4 p-4 border rounded-lg">
                        <div className="flex-1">
                          <h4 className="font-bold">{item.name[currentLang]}</h4>
                          <p className="text-sm text-gray-600">CHF {item.price.toFixed(2)}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8 bg-transparent"
                            onClick={() => removeFromCart(item.id)}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="w-8 text-center font-bold">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8 bg-transparent"
                            onClick={() => addToCart(item)}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </>
                )}
              </div>

              {cart.length > 0 && (
                <div className="border-t pt-4 mt-4">
                  <div className="flex justify-between items-center font-bold text-lg mb-4">
                    <span>{getTranslation(currentLang, "total")}:</span>
                    <span>CHF {getTotalPrice().toFixed(2)}</span>
                  </div>
                  <Button
                    onClick={sendWhatsAppMessage}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-bold"
                    size="lg"
                  >
                    <MessageCircle className="h-4 w-4 mr-2" />
                    {getTranslation(currentLang, "sendViaWhatsApp")}
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer currentLang={currentLang} />
    </div>
  )
}
