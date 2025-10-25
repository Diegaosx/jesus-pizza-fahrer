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
import { CheckoutDialog } from "@/components/checkout-dialog"
import { CartBottomBar } from "@/components/cart-bottom-bar"

interface Product {
  id: number
  name: { de: string; en: string; pt: string }
  price: number
  price_family?: number
  image: string
  description: { de: string; en: string; pt: string }
  ingredients: { de: string; en: string; pt: string }
  category: string
}

interface CartItem extends Product {
  quantity: number
}

export default function OrderPage() {
  const [currentLang, setCurrentLang] = useState<Language>("de")
  const [cart, setCart] = useState<CartItem[]>([])
  const [isMobile, setIsMobile] = useState(false)
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [showCheckout, setShowCheckout] = useState(false)
  const [pageTitle, setPageTitle] = useState<string>("WARENKORB")
  const [pageSubtitle, setPageSubtitle] = useState<string | undefined>(undefined)

  useEffect(() => {
    const fetchPageContent = async () => {
      try {
        const [titleRes, subtitleRes] = await Promise.all([
          fetch(`/api/page-content?page_key=order&section_key=title`),
          fetch(`/api/page-content?page_key=order&section_key=subtitle`),
        ])

        if (titleRes.ok) {
          const titleData = await titleRes.json()
          const titleKey = `content_${currentLang}` as keyof typeof titleData
          setPageTitle(titleData[titleKey] || titleData.content_de || "WARENKORB")
        }

        if (subtitleRes.ok) {
          const subtitleData = await subtitleRes.json()
          const subtitleKey = `content_${currentLang}` as keyof typeof subtitleData
          setPageSubtitle(subtitleData[subtitleKey] || subtitleData.content_de)
        }
      } catch (error) {
        console.error("[v0] Error fetching page content:", error)
      }
    }

    fetchPageContent()
  }, [currentLang])

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("/api/products")
        const data = await response.json()

        const transformedProducts = data.products.map((product: any) => ({
          id: product.id,
          name: {
            de: product.name_de,
            en: product.name_en,
            pt: product.name_pt,
          },
          price: Number(product.price),
          price_family: product.price_family ? Number(product.price_family) : undefined,
          image: product.image_url || "/placeholder.svg?height=300&width=300",
          description: {
            de: product.description_de || "",
            en: product.description_en || "",
            pt: product.description_pt || "",
          },
          ingredients: {
            de: product.ingredients_de || "",
            en: product.ingredients_en || "",
            pt: product.ingredients_pt || "",
          },
          category: product.category,
        }))

        setProducts(transformedProducts)
      } catch (error) {
        console.error("[v0] Failed to fetch products:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchProducts()
  }, [])

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent))
    }
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  useEffect(() => {
    const savedCart = localStorage.getItem("cart")
    if (savedCart) {
      setCart(JSON.parse(savedCart))
    }
  }, [])

  useEffect(() => {
    if (cart.length > 0) {
      localStorage.setItem("cart", JSON.stringify(cart))
    } else {
      localStorage.removeItem("cart")
    }
  }, [cart])

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item))
      }
      return [...prev, { ...product, quantity: 1 }]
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

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0)
  }

  const handleCheckoutComplete = (orderNumber: string) => {
    setCart([])
  }

  const handleOpenCheckout = () => {
    if (cart.length === 0) return
    setShowCheckout(true)
  }

  const groupedProducts = products.reduce(
    (acc, product) => {
      if (!acc[product.category]) {
        acc[product.category] = []
      }
      acc[product.category].push(product)
      return acc
    },
    {} as Record<string, Product[]>,
  )

  const categoryOrder = ["PIZZAS", "EXTRAS", "SALADA", "BEBIDAS", "SOBREMESA"]
  const categoryLabels: Record<string, { de: string; en: string; pt: string }> = {
    PIZZAS: { de: "Pizzas", en: "Pizzas", pt: "Pizzas" },
    EXTRAS: { de: "Extras", en: "Extras", pt: "Extras" },
    SALADA: { de: "Salate", en: "Salads", pt: "Saladas" },
    BEBIDAS: { de: "Getränke", en: "Drinks", pt: "Bebidas" },
    SOBREMESA: { de: "Desserts", en: "Desserts", pt: "Sobremesas" },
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
          <h1 className="text-6xl md:text-7xl font-bold text-white tracking-wider mb-4">{pageTitle}</h1>
          {pageSubtitle && <p className="text-xl md:text-2xl text-white font-medium">{pageSubtitle}</p>}
        </div>

        {/* Wave divider at bottom */}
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

      <main className="flex-1 bg-yellow-400 pt-24 pb-8">
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
          <div className="flex gap-6">
            <div className="flex-1">
              {isLoading ? (
                <div className="text-center py-12">
                  <p className="text-gray-600">Laden...</p>
                </div>
              ) : (
                <div className="space-y-12">
                  {categoryOrder.map((category) => {
                    const categoryProducts = groupedProducts[category]
                    if (!categoryProducts || categoryProducts.length === 0) return null

                    return (
                      <div key={category} className="space-y-6">
                        <div className="border-b-4 border-red-600 pb-2">
                          <h2 className="text-3xl font-bold text-gray-800">{categoryLabels[category][currentLang]}</h2>
                          {category === "PIZZAS" && <p className="text-sm text-gray-700 mt-1">32cm / Familie 50cm</p>}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                          {categoryProducts.map((product) => (
                            <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                              {product.image && product.image !== "/placeholder.svg?height=300&width=300" && (
                                <div className="relative h-48 bg-gray-200">
                                  <Image
                                    src={product.image || "/placeholder.svg"}
                                    alt={product.name[currentLang]}
                                    fill
                                    className="object-cover"
                                  />
                                </div>
                              )}

                              <CardHeader>
                                <CardTitle className="text-lg">{product.name[currentLang]}</CardTitle>
                              </CardHeader>

                              <CardContent>
                                {product.description[currentLang] && (
                                  <p className="text-gray-600 text-sm mb-2">{product.description[currentLang]}</p>
                                )}
                                {product.ingredients[currentLang] && (
                                  <p className="text-gray-500 text-xs mb-4 italic">
                                    {product.ingredients[currentLang]}
                                  </p>
                                )}
                                <div className="flex items-center justify-between">
                                  <div>
                                    <span className="text-2xl font-bold text-red-600">
                                      CHF {product.price.toFixed(2)}
                                    </span>
                                    {product.price_family && (
                                      <span className="text-sm text-gray-600 ml-2">
                                        / CHF {product.price_family.toFixed(2)} (50cm)
                                      </span>
                                    )}
                                  </div>
                                  <Button
                                    onClick={() => addToCart(product)}
                                    className="bg-green-600 hover:bg-green-700 text-white"
                                  >
                                    <Plus className="h-4 w-4 mr-1" />
                                    {getTranslation(currentLang, "addToCart")}
                                  </Button>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>

            <div className={isMobile ? "hidden" : "lg:block w-96 flex-shrink-0"}>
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
                      onClick={handleOpenCheckout}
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
        </div>
      </main>

      <Footer currentLang={currentLang} />

      <CartBottomBar itemCount={getTotalItems()} total={getTotalPrice()} currentLang={currentLang} />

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
