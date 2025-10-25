"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { useAdminLanguage } from "@/contexts/admin-language-context"
import { Loader2, Upload, X } from "lucide-react"

interface Product {
  id?: number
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
  category: string
  image_url?: string
  is_active: boolean
  display_order: number
}

interface ProductFormDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  product?: Product | null
  onSuccess: () => void
}

const CATEGORIES = ["PIZZAS", "BEBIDAS", "SALADA", "EXTRAS", "SOBREMESA"]

export function ProductFormDialog({ open, onOpenChange, product, onSuccess }: ProductFormDialogProps) {
  const { t } = useAdminLanguage()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [imagePreview, setImagePreview] = useState<string | null>(null)

  const [formData, setFormData] = useState<Product>({
    name_de: "",
    name_en: "",
    name_pt: "",
    description_de: "",
    description_en: "",
    description_pt: "",
    ingredients_de: "",
    ingredients_en: "",
    ingredients_pt: "",
    price: 0,
    price_family: undefined,
    category: "PIZZAS",
    image_url: "",
    is_active: true,
    display_order: 0,
  })

  useEffect(() => {
    if (product) {
      setFormData(product)
      setImagePreview(product.image_url || null)
    } else {
      setFormData({
        name_de: "",
        name_en: "",
        name_pt: "",
        description_de: "",
        description_en: "",
        description_pt: "",
        ingredients_de: "",
        ingredients_en: "",
        ingredients_pt: "",
        price: 0,
        price_family: undefined,
        category: "PIZZAS",
        image_url: "",
        is_active: true,
        display_order: 0,
      })
      setImagePreview(null)
    }
  }, [product, open])

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsUploading(true)
    try {
      const formData = new FormData()
      formData.append("file", file)

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) throw new Error("Upload failed")

      const data = await response.json()
      setFormData((prev) => ({ ...prev, image_url: data.url }))
      setImagePreview(data.url)

      toast({
        title: t("products.imageUploaded"),
        description: t("products.imageUploadedDesc"),
      })
    } catch (error) {
      toast({
        title: t("products.uploadError"),
        description: t("products.uploadErrorDesc"),
        variant: "destructive",
      })
    } finally {
      setIsUploading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const url = product ? `/api/products/${product.id}` : "/api/products"
      const method = product ? "PUT" : "POST"

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (!response.ok) throw new Error("Failed to save product")

      toast({
        title: product ? t("products.updated") : t("products.created"),
        description: product ? t("products.updatedDesc") : t("products.createdDesc"),
      })

      onSuccess()
      onOpenChange(false)
    } catch (error) {
      toast({
        title: t("products.error"),
        description: t("products.errorDesc"),
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{product ? t("products.editProduct") : t("products.addProduct")}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Image Upload */}
          <div className="space-y-2">
            <Label>{t("products.image")}</Label>
            <div className="flex items-center gap-4">
              {imagePreview && (
                <div className="relative w-32 h-32 rounded-lg overflow-hidden border">
                  <img src={imagePreview || "/placeholder.svg"} alt="Preview" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => {
                      setImagePreview(null)
                      setFormData((prev) => ({ ...prev, image_url: "" }))
                    }}
                    className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}
              <div>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={isUploading}
                  className="hidden"
                  id="image-upload"
                />
                <Label htmlFor="image-upload">
                  <Button type="button" variant="outline" disabled={isUploading} asChild>
                    <span>
                      {isUploading ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <Upload className="mr-2 h-4 w-4" />
                      )}
                      {t("products.uploadImage")}
                    </span>
                  </Button>
                </Label>
              </div>
            </div>
          </div>

          {/* Category and Prices */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>{t("products.category")}</Label>
              <Select
                value={formData.category}
                onValueChange={(value) => setFormData({ ...formData, category: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>{t("products.price")} (CHF)</Label>
              <Input
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: Number.parseFloat(e.target.value) })}
                required
              />
            </div>
          </div>

          {formData.category === "PIZZAS" && (
            <div className="space-y-2">
              <Label>
                {t("products.familyPrice")} (CHF) - {t("products.optional")}
              </Label>
              <Input
                type="number"
                step="0.01"
                value={formData.price_family || ""}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    price_family: e.target.value ? Number.parseFloat(e.target.value) : undefined,
                  })
                }
              />
            </div>
          )}

          {/* Names in 3 languages */}
          <div className="space-y-4">
            <h3 className="font-semibold">{t("products.names")}</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>{t("products.nameDe")}</Label>
                <Input
                  value={formData.name_de}
                  onChange={(e) => setFormData({ ...formData, name_de: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label>{t("products.nameEn")}</Label>
                <Input
                  value={formData.name_en}
                  onChange={(e) => setFormData({ ...formData, name_en: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label>{t("products.namePt")}</Label>
                <Input
                  value={formData.name_pt}
                  onChange={(e) => setFormData({ ...formData, name_pt: e.target.value })}
                  required
                />
              </div>
            </div>
          </div>

          {/* Descriptions in 3 languages */}
          <div className="space-y-4">
            <h3 className="font-semibold">{t("products.descriptions")}</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>{t("products.descriptionDe")}</Label>
                <Textarea
                  value={formData.description_de}
                  onChange={(e) => setFormData({ ...formData, description_de: e.target.value })}
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label>{t("products.descriptionEn")}</Label>
                <Textarea
                  value={formData.description_en}
                  onChange={(e) => setFormData({ ...formData, description_en: e.target.value })}
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label>{t("products.descriptionPt")}</Label>
                <Textarea
                  value={formData.description_pt}
                  onChange={(e) => setFormData({ ...formData, description_pt: e.target.value })}
                  rows={3}
                />
              </div>
            </div>
          </div>

          {/* Ingredients in 3 languages */}
          <div className="space-y-4">
            <h3 className="font-semibold">{t("products.ingredients")}</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>{t("products.ingredientsDe")}</Label>
                <Textarea
                  value={formData.ingredients_de}
                  onChange={(e) => setFormData({ ...formData, ingredients_de: e.target.value })}
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label>{t("products.ingredientsEn")}</Label>
                <Textarea
                  value={formData.ingredients_en}
                  onChange={(e) => setFormData({ ...formData, ingredients_en: e.target.value })}
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label>{t("products.ingredientsPt")}</Label>
                <Textarea
                  value={formData.ingredients_pt}
                  onChange={(e) => setFormData({ ...formData, ingredients_pt: e.target.value })}
                  rows={3}
                />
              </div>
            </div>
          </div>

          {/* Display Order */}
          <div className="space-y-2">
            <Label>{t("products.displayOrder")}</Label>
            <Input
              type="number"
              value={formData.display_order}
              onChange={(e) => setFormData({ ...formData, display_order: Number.parseInt(e.target.value) })}
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={isLoading}>
              {t("products.cancel")}
            </Button>
            <Button type="submit" disabled={isLoading} className="bg-green-600 hover:bg-green-700">
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {product ? t("products.update") : t("products.create")}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
