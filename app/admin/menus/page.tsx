"use client"

import { useState, useEffect } from "react"
import { AdminLayout } from "@/components/admin-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Plus, Edit, Trash2, Save, ImageIcon } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useAdminLanguage } from "@/contexts/admin-language-context"

interface MenuItem {
  id: number
  item_number: number
  name: string
  price: number
  currency: string
  ingredients: string
  display_order: number
  is_active: boolean
}

interface PageSection {
  id: number
  section_key: string
  content_text: string | null
  image_url_1: string | null
  image_url_2: string | null
  image_url_3: string | null
}

export default function MenusManagement() {
  const { t } = useAdminLanguage()
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [sections, setSections] = useState<PageSection[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null)
  const { toast } = useToast()

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [menuResponse, sectionsResponse] = await Promise.all([
        fetch("/api/menu-items"),
        fetch("/api/page-sections?page_slug=menus"),
      ])

      const menuData = await menuResponse.json()
      const sectionsData = await sectionsResponse.json()

      setMenuItems(menuData.menuItems || [])
      setSections(sectionsData.sections || [])
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load menu data",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleUpdateSection = async (sectionKey: string, field: string, value: string) => {
    try {
      const section = sections.find((s) => s.section_key === sectionKey)
      if (!section) return

      const updatedSection = { ...section, [field]: value }

      const response = await fetch("/api/page-sections", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          page_slug: "menus",
          section_key: sectionKey,
          content_text: updatedSection.content_text,
          image_url_1: updatedSection.image_url_1,
          image_url_2: updatedSection.image_url_2,
          image_url_3: updatedSection.image_url_3,
        }),
      })

      if (!response.ok) throw new Error("Failed to update")

      toast({
        title: "Success",
        description: "Section updated successfully",
      })

      fetchData()
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update section",
        variant: "destructive",
      })
    }
  }

  const handleUpdateMenuItem = async (item: MenuItem) => {
    try {
      const response = await fetch(`/api/menu-items/${item.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item),
      })

      if (!response.ok) throw new Error("Failed to update")

      toast({
        title: "Success",
        description: "Menu item updated successfully",
      })

      setEditingItem(null)
      fetchData()
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update menu item",
        variant: "destructive",
      })
    }
  }

  const handleDeleteMenuItem = async (id: number) => {
    if (!confirm("Are you sure you want to delete this menu item?")) return

    try {
      const response = await fetch(`/api/menu-items/${id}`, { method: "DELETE" })
      if (!response.ok) throw new Error("Failed to delete")

      toast({
        title: "Success",
        description: "Menu item deleted successfully",
      })

      fetchData()
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete menu item",
        variant: "destructive",
      })
    }
  }

  const getSection = (key: string) => sections.find((s) => s.section_key === key)

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="text-center py-12">Loading...</div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Menüs Page Management</h1>
          <p className="text-gray-500 mt-1">Manage the Menüs page content and menu items</p>
        </div>

        {/* Page Sections */}
        <Card>
          <CardHeader>
            <CardTitle>Page Sections</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Hero Title */}
            <div>
              <Label>Hero Title (MENÜS)</Label>
              <Input
                value={getSection("hero_title")?.content_text || ""}
                onChange={(e) => handleUpdateSection("hero_title", "content_text", e.target.value)}
                onBlur={(e) => handleUpdateSection("hero_title", "content_text", e.target.value)}
              />
            </div>

            {/* Hero Subtitle */}
            <div>
              <Label>Hero Subtitle (PIZZA)</Label>
              <Input
                value={getSection("hero_subtitle")?.content_text || ""}
                onChange={(e) => handleUpdateSection("hero_subtitle", "content_text", e.target.value)}
                onBlur={(e) => handleUpdateSection("hero_subtitle", "content_text", e.target.value)}
              />
            </div>

            {/* Footer Text */}
            <div>
              <Label>Footer Text (EN GUETE!)</Label>
              <Input
                value={getSection("footer_text")?.content_text || ""}
                onChange={(e) => handleUpdateSection("footer_text", "content_text", e.target.value)}
                onBlur={(e) => handleUpdateSection("footer_text", "content_text", e.target.value)}
              />
            </div>

            {/* Hero Images */}
            <div className="space-y-3">
              <Label className="flex items-center gap-2">
                <ImageIcon className="h-4 w-4" />
                Hero Images (3 vertical images at top)
              </Label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[1, 2, 3].map((num) => (
                  <Input
                    key={num}
                    placeholder={`Image ${num} URL`}
                    value={(getSection("hero_images")?.[`image_url_${num}` as keyof PageSection] as string) || ""}
                    onChange={(e) => handleUpdateSection("hero_images", `image_url_${num}`, e.target.value)}
                    onBlur={(e) => handleUpdateSection("hero_images", `image_url_${num}`, e.target.value)}
                  />
                ))}
              </div>
            </div>

            {/* Side Images */}
            <div className="space-y-3">
              <Label className="flex items-center gap-2">
                <ImageIcon className="h-4 w-4" />
                Side Images (images in yellow section)
              </Label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[1, 2, 3].map((num) => (
                  <Input
                    key={num}
                    placeholder={`Side Image ${num} URL`}
                    value={(getSection("side_images")?.[`image_url_${num}` as keyof PageSection] as string) || ""}
                    onChange={(e) => handleUpdateSection("side_images", `image_url_${num}`, e.target.value)}
                    onBlur={(e) => handleUpdateSection("side_images", `image_url_${num}`, e.target.value)}
                  />
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Menu Items */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Menu Items (Pizzas)</CardTitle>
              <Button className="bg-green-600 hover:bg-green-700">
                <Plus className="mr-2 h-4 w-4" />
                Add Item
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {menuItems.map((item) => (
                <Card key={item.id}>
                  <CardContent className="pt-6">
                    {editingItem?.id === item.id ? (
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label>Number</Label>
                            <Input
                              type="number"
                              value={editingItem.item_number}
                              onChange={(e) =>
                                setEditingItem({ ...editingItem, item_number: Number.parseInt(e.target.value) })
                              }
                            />
                          </div>
                          <div>
                            <Label>Price (CHF)</Label>
                            <Input
                              type="number"
                              step="0.01"
                              value={editingItem.price}
                              onChange={(e) =>
                                setEditingItem({ ...editingItem, price: Number.parseFloat(e.target.value) })
                              }
                            />
                          </div>
                        </div>
                        <div>
                          <Label>Name</Label>
                          <Input
                            value={editingItem.name}
                            onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label>Ingredients</Label>
                          <Textarea
                            value={editingItem.ingredients}
                            onChange={(e) => setEditingItem({ ...editingItem, ingredients: e.target.value })}
                            rows={2}
                          />
                        </div>
                        <div className="flex gap-2">
                          <Button onClick={() => handleUpdateMenuItem(editingItem)} className="bg-green-600">
                            <Save className="mr-2 h-4 w-4" />
                            Save
                          </Button>
                          <Button variant="outline" onClick={() => setEditingItem(null)}>
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-baseline gap-2 mb-2">
                            <span className="text-lg font-bold text-[#C41E3A]">
                              {String(item.item_number).padStart(2, "0")}. {item.name}
                            </span>
                            <span className="text-lg font-bold text-[#C41E3A]">
                              {item.price.toFixed(2)} {item.currency}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600">{item.ingredients}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" onClick={() => setEditingItem(item)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleDeleteMenuItem(item.id)}>
                            <Trash2 className="h-4 w-4 text-red-600" />
                          </Button>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
