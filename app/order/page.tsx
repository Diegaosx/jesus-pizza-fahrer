"use client"

import { useState } from "react"
import Image from "next/image"
import { type Language, getTranslation } from "@/lib/i18n"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Plus, Minus, ShoppingCart, MessageCircle } from "lucide-react"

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
  const [isCartOpen, setIsCartOpen] = useState(false)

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
    const phoneNumber = "41765931127" // Swiss number format
    const message = generateWhatsAppMessage()
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <div className="min-h-screen flex flex-col bg-yellow-400">
      <Header currentLang={currentLang} onLanguageChange={setCurrentLang} />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">{getTranslation(currentLang, "products")}</h1>

          <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
            <SheetTrigger asChild>
              <Button className="relative bg-red-600 hover:bg-red-700 text-white">
                <ShoppingCart className="h-5 w-5 mr-2" />
                {getTranslation(currentLang, "cart")}
                {getTotalItems() > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0 flex items-center justify-center bg-green-600">
                    {getTotalItems()}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>{getTranslation(currentLang, "cart")}</SheetTitle>
              </SheetHeader>

              <div className="mt-6 space-y-4">
                {cart.length === 0 ? (
                  <p className="text-gray-600">{getTranslation(currentLang, "emptyCart")}</p>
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
                  </>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
      </main>

      <Footer currentLang={currentLang} />
    </div>
  )
}
