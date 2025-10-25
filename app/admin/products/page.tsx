"use client"

import { useState, useEffect } from "react"
import { AdminLayout } from "@/components/admin-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Edit, Trash2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { ProductFormDialog } from "@/components/product-form-dialog"
import { useAdminLanguage } from "@/contexts/admin-language-context"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface Product {
  id: number
  name_de: string
  name_en: string
  name_pt: string
  description_de: string
  description_en: string
  description_pt: string
  ingredients_de: string
  ingredients_en: string
  ingredients_pt: string
  price: number
  price_family?: number
  currency: string
  category: string
  image_url?: string
  is_active: boolean
  display_order: number
}

const DEFAULT_CATEGORIES = ["PIZZAS", "BEBIDAS", "SALADA", "EXTRAS", "SOBREMESA"]

export default function ProductsManagement() {
  const { t, language } = useAdminLanguage()

  const translations = t || {}
  const productsT = translations.products || {}
  const categoriesT = translations.categories || {}

  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [deleteProduct, setDeleteProduct] = useState<Product | null>(null)
  const [activeCategory, setActiveCategory] = useState("PIZZAS")
  const { toast } = useToast()

  const [orderPageContent, setOrderPageContent] = useState({
    title_de: "",
    title_en: "",
    title_pt: "",
    subtitle_de: "",
    subtitle_en: "",
    subtitle_pt: "",
  })
  const [isSavingPageContent, setIsSavingPageContent] = useState(false)

  useEffect(() => {
    fetchProducts()
    fetchOrderPageContent()
  }, [])

  const fetchProducts = async () => {
    try {
      const response = await fetch("/api/products")
      const data = await response.json()
      setProducts(data.products || [])
    } catch (error) {
      console.error("[v0] Error fetching products:", error)
      toast({
        title: productsT.error || "Error",
        description: productsT.loadError || "Failed to load products",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const fetchOrderPageContent = async () => {
    try {
      const [titleRes, subtitleRes] = await Promise.all([
        fetch("/api/page-content?page_key=order&section_key=title"),
        fetch("/api/page-content?page_key=order&section_key=subtitle"),
      ])

      const titleData = titleRes.ok ? await titleRes.json() : {}
      const subtitleData = subtitleRes.ok ? await subtitleRes.json() : {}

      setOrderPageContent({
        title_de: titleData.content_de || "WARENKORB",
        title_en: titleData.content_en || "SHOPPING CART",
        title_pt: titleData.content_pt || "CARRINHO",
        subtitle_de: subtitleData.content_de || "",
        subtitle_en: subtitleData.content_en || "",
        subtitle_pt: subtitleData.content_pt || "",
      })
    } catch (error) {
      console.error("[v0] Error fetching order page content:", error)
    }
  }

  const saveOrderPageContent = async () => {
    setIsSavingPageContent(true)
    try {
      const updates = [
        {
          page_key: "order",
          section_key: "title",
          content_de: orderPageContent.title_de,
          content_en: orderPageContent.title_en,
          content_pt: orderPageContent.title_pt,
        },
        {
          page_key: "order",
          section_key: "subtitle",
          content_de: orderPageContent.subtitle_de,
          content_en: orderPageContent.subtitle_en,
          content_pt: orderPageContent.subtitle_pt,
        },
      ]

      for (const update of updates) {
        const response = await fetch("/api/page-content", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(update),
        })

        if (!response.ok) throw new Error("Failed to update page content")
      }

      toast({
        title: "Saved",
        description: "Order page content updated successfully",
      })
    } catch (error) {
      console.error("[v0] Error saving order page content:", error)
      toast({
        title: "Error",
        description: "Failed to save order page content",
        variant: "destructive",
      })
    } finally {
      setIsSavingPageContent(false)
    }
  }

  const handleDelete = async () => {
    if (!deleteProduct) return

    try {
      const response = await fetch(`/api/products/${deleteProduct.id}`, {
        method: "DELETE",
      })

      if (!response.ok) throw new Error("Delete failed")

      toast({
        title: productsT.deleted || "Product Deleted",
        description: productsT.deletedDesc || "The product has been successfully deleted",
      })

      fetchProducts()
    } catch (error) {
      console.error("[v0] Error deleting product:", error)
      toast({
        title: productsT.error || "Error",
        description: productsT.deleteError || "Failed to delete product",
        variant: "destructive",
      })
    } finally {
      setDeleteProduct(null)
    }
  }

  const getProductName = (product: Product) => {
    switch (language) {
      case "en":
        return product.name_en
      case "pt":
        return product.name_pt
      default:
        return product.name_de
    }
  }

  const getProductDescription = (product: Product) => {
    switch (language) {
      case "en":
        return product.description_en
      case "pt":
        return product.description_pt
      default:
        return product.description_de
    }
  }

  const getProductIngredients = (product: Product) => {
    switch (language) {
      case "en":
        return product.ingredients_en
      case "pt":
        return product.ingredients_pt
      default:
        return product.ingredients_de
    }
  }

  const CATEGORIES = DEFAULT_CATEGORIES

  const getCategoryLabel = (cat: string) => {
    if (categoriesT && typeof categoriesT === "object" && cat in categoriesT) {
      return categoriesT[cat as keyof typeof categoriesT]
    }
    return cat
  }

  const filteredProducts = products.filter((p) => p.category === activeCategory)

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">{productsT.title || "Manage Products"}</h1>
            <p className="text-gray-500 mt-1">{productsT.subtitle || "Manage your pizza menu and products"}</p>
          </div>
          <Button
            className="bg-green-600 hover:bg-green-700"
            onClick={() => {
              setSelectedProduct(null)
              setIsDialogOpen(true)
            }}
          >
            <Plus className="mr-2 h-4 w-4" />
            {productsT.addProduct || "Add Product"}
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Order Page Content</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Title (DE)</Label>
                <Input
                  value={orderPageContent.title_de}
                  onChange={(e) => setOrderPageContent({ ...orderPageContent, title_de: e.target.value })}
                  placeholder="WARENKORB"
                />
              </div>
              <div className="space-y-2">
                <Label>Title (EN)</Label>
                <Input
                  value={orderPageContent.title_en}
                  onChange={(e) => setOrderPageContent({ ...orderPageContent, title_en: e.target.value })}
                  placeholder="SHOPPING CART"
                />
              </div>
              <div className="space-y-2">
                <Label>Title (PT)</Label>
                <Input
                  value={orderPageContent.title_pt}
                  onChange={(e) => setOrderPageContent({ ...orderPageContent, title_pt: e.target.value })}
                  placeholder="CARRINHO"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Subtitle (DE)</Label>
                <Input
                  value={orderPageContent.subtitle_de}
                  onChange={(e) => setOrderPageContent({ ...orderPageContent, subtitle_de: e.target.value })}
                  placeholder="Wählen Sie Ihre Lieblingspizzas"
                />
              </div>
              <div className="space-y-2">
                <Label>Subtitle (EN)</Label>
                <Input
                  value={orderPageContent.subtitle_en}
                  onChange={(e) => setOrderPageContent({ ...orderPageContent, subtitle_en: e.target.value })}
                  placeholder="Choose your favorite pizzas"
                />
              </div>
              <div className="space-y-2">
                <Label>Subtitle (PT)</Label>
                <Input
                  value={orderPageContent.subtitle_pt}
                  onChange={(e) => setOrderPageContent({ ...orderPageContent, subtitle_pt: e.target.value })}
                  placeholder="Escolha suas pizzas favoritas"
                />
              </div>
            </div>

            <Button
              onClick={saveOrderPageContent}
              disabled={isSavingPageContent}
              className="bg-green-600 hover:bg-green-700"
            >
              {isSavingPageContent ? "Saving..." : "Save Order Page Content"}
            </Button>
          </CardContent>
        </Card>

        <Tabs value={activeCategory} onValueChange={setActiveCategory}>
          <TabsList className="grid w-full grid-cols-5">
            {CATEGORIES.map((cat) => (
              <TabsTrigger key={cat} value={cat}>
                {getCategoryLabel(cat)}
              </TabsTrigger>
            ))}
          </TabsList>

          {CATEGORIES.map((cat) => (
            <TabsContent key={cat} value={cat}>
              {isLoading ? (
                <div className="text-center py-12">{productsT.loading || "Loading products..."}</div>
              ) : filteredProducts.length === 0 ? (
                <div className="text-center py-12 text-gray-500">{productsT.noProducts || "No products found"}</div>
              ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {filteredProducts.map((product) => (
                    <Card key={product.id}>
                      <CardHeader>
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <CardTitle className="text-lg">{getProductName(product)}</CardTitle>
                            {product.image_url && (
                              <div className="mt-2 w-full h-32 rounded-lg overflow-hidden bg-gray-100">
                                <img
                                  src={product.image_url || "/placeholder.svg"}
                                  alt={getProductName(product)}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                setSelectedProduct(product)
                                setIsDialogOpen(true)
                              }}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm" onClick={() => setDeleteProduct(product)}>
                              <Trash2 className="h-4 w-4 text-red-600" />
                            </Button>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        {getProductDescription(product) && (
                          <p className="text-sm text-gray-600 mb-2">{getProductDescription(product)}</p>
                        )}
                        {getProductIngredients(product) && (
                          <p className="text-xs text-gray-500 mb-3 italic">{getProductIngredients(product)}</p>
                        )}
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-2xl font-bold text-green-600">
                              {product.currency} {Number(product.price).toFixed(2)}
                            </span>
                            {product.price_family && (
                              <span className="text-sm text-gray-500 ml-2">
                                / {product.currency} {Number(product.price_family).toFixed(2)} (50cm)
                              </span>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>

        <ProductFormDialog
          open={isDialogOpen}
          onOpenChange={setIsDialogOpen}
          product={selectedProduct}
          onSuccess={fetchProducts}
        />

        <AlertDialog open={!!deleteProduct} onOpenChange={() => setDeleteProduct(null)}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>{productsT.deleteConfirm || "Confirm Deletion"}</AlertDialogTitle>
              <AlertDialogDescription>
                {productsT.deleteConfirmDesc || "Are you sure you want to delete this product?"}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>{productsT.cancel || "Cancel"}</AlertDialogCancel>
              <AlertDialogAction onClick={handleDelete} className="bg-red-600 hover:bg-red-700">
                {productsT.delete || "Delete"}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </AdminLayout>
  )
}
