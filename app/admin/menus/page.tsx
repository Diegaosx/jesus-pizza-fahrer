"use client"

import { useState, useEffect } from "react"
import { AdminLayout } from "@/components/admin-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Edit, Trash2, Save, ImageIcon } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useAdminLanguage } from "@/contexts/admin-language-context"

interface MenuItem {
  id: number
  name_de: string
  name_en: string
  name_pt: string
  price: number
  ingredients_de: string
  ingredients_en: string
  ingredients_pt: string
  display_order: number
  is_active: boolean
}

interface PageSection {
  id?: number
  section_key: string
  content_text_de?: string
  content_text_en?: string
  content_text_pt?: string
  image_url_1?: string
  image_url_2?: string
  image_url_3?: string
}

export default function MenusManagement() {
  const { t } = useAdminLanguage()
  const translations = t || {}
  const menusT = translations.menus || {}
  const commonT = translations.common || {}

  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [sections, setSections] = useState<Record<string, PageSection>>({})
  const [isLoading, setIsLoading] = useState(true)
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null)
  const [newItem, setNewItem] = useState<Partial<MenuItem> | null>(null)
  const [currentLang, setCurrentLang] = useState<"de" | "en" | "pt">("de")
  const { toast } = useToast()

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [menuResponse, sectionsResponse] = await Promise.all([
        fetch("/api/menu-items?lang=de"),
        fetch("/api/page-sections?page_slug=menus&lang=de"),
      ])

      const menuData = await menuResponse.json()
      const sectionsData = await sectionsResponse.json()

      console.log("[v0] Menu data:", menuData)
      console.log("[v0] Sections data:", sectionsData)

      setMenuItems(menuData.menuItems || [])

      const sectionsMap: Record<string, PageSection> = {}
      sectionsData.sections?.forEach((section: PageSection) => {
        sectionsMap[section.section_key] = section
      })
      setSections(sectionsMap)
    } catch (error) {
      console.error("[v0] Error fetching data:", error)
      toast({
        title: menusT.error || "Error",
        description: menusT.updateError || "Failed to update",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleUpdateSection = async (sectionKey: string, field: string, value: string) => {
    try {
      const section = sections[sectionKey] || { section_key: sectionKey }
      const updateData: any = {
        page_slug: "menus",
        section_key: sectionKey,
      }

      if (field.startsWith("content_")) {
        updateData[field] = value
      } else if (field.startsWith("image_url_")) {
        updateData[field] = value
      }

      const response = await fetch("/api/page-sections", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updateData),
      })

      if (!response.ok) throw new Error("Failed to update")

      toast({
        title: menusT.success || "Success",
        description: menusT.sectionUpdated || "Section updated successfully",
      })

      fetchData()
    } catch (error) {
      console.error("[v0] Error updating section:", error)
      toast({
        title: menusT.error || "Error",
        description: menusT.updateError || "Failed to update",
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
        title: menusT.success || "Success",
        description: menusT.itemUpdated || "Menu item updated successfully",
      })

      setEditingItem(null)
      fetchData()
    } catch (error) {
      console.error("[v0] Error updating menu item:", error)
      toast({
        title: menusT.error || "Error",
        description: menusT.updateError || "Failed to update",
        variant: "destructive",
      })
    }
  }

  const handleCreateMenuItem = async () => {
    if (!newItem?.name_de || !newItem?.price || !newItem?.ingredients_de) {
      toast({
        title: menusT.error || "Error",
        description: menusT.fillRequired || "Please fill in all required fields",
        variant: "destructive",
      })
      return
    }

    try {
      const response = await fetch("/api/menu-items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...newItem,
          item_number: menuItems.length + 1,
          display_order: menuItems.length + 1,
          is_active: true,
        }),
      })

      if (!response.ok) throw new Error("Failed to create")

      toast({
        title: menusT.success || "Success",
        description: menusT.itemCreated || "Menu item created successfully",
      })

      setNewItem(null)
      fetchData()
    } catch (error) {
      console.error("[v0] Error creating menu item:", error)
      toast({
        title: menusT.error || "Error",
        description: menusT.updateError || "Failed to update",
        variant: "destructive",
      })
    }
  }

  const handleDeleteMenuItem = async (id: number) => {
    if (!confirm(menusT.deleteConfirm || "Are you sure you want to delete this item?")) return

    try {
      const response = await fetch(`/api/menu-items/${id}`, { method: "DELETE" })
      if (!response.ok) throw new Error("Failed to delete")

      toast({
        title: menusT.success || "Success",
        description: menusT.itemDeleted || "Menu item deleted successfully",
      })

      fetchData()
    } catch (error) {
      console.error("[v0] Error deleting menu item:", error)
      toast({
        title: menusT.error || "Error",
        description: menusT.updateError || "Failed to update",
        variant: "destructive",
      })
    }
  }

  const getSection = (key: string) => sections[key] || { section_key: key }

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="text-center py-12">{menusT.loading || "Loading..."}</div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">{menusT.title || "Menüs Page Management"}</h1>
          <p className="text-gray-500 mt-1">{menusT.subtitle || "Manage the Menüs page content and menu items"}</p>
        </div>

        {/* Page Sections */}
        <Card>
          <CardHeader>
            <CardTitle>{menusT.pageSections || "Page Sections"}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Language Tabs for Page Sections */}
            <Tabs value={currentLang} onValueChange={(v) => setCurrentLang(v as "de" | "en" | "pt")}>
              <TabsList>
                <TabsTrigger value="de">Deutsch (DE)</TabsTrigger>
                <TabsTrigger value="en">English (EN)</TabsTrigger>
                <TabsTrigger value="pt">Português (PT)</TabsTrigger>
              </TabsList>

              <TabsContent value={currentLang} className="space-y-6 mt-6">
                {/* Hero Title */}
                <div>
                  <Label>{menusT.heroTitle || "Hero Title (MENÜS)"}</Label>
                  <Input
                    value={getSection("hero_title")[`content_text_${currentLang}`] || ""}
                    onChange={(e) => {
                      setSections({
                        ...sections,
                        hero_title: {
                          ...getSection("hero_title"),
                          [`content_text_${currentLang}`]: e.target.value,
                        },
                      })
                    }}
                    onBlur={(e) => handleUpdateSection("hero_title", `content_${currentLang}`, e.target.value)}
                  />
                </div>

                {/* Hero Subtitle */}
                <div>
                  <Label>{menusT.heroSubtitle || "Hero Subtitle (PIZZA)"}</Label>
                  <Input
                    value={getSection("hero_subtitle")[`content_text_${currentLang}`] || ""}
                    onChange={(e) => {
                      setSections({
                        ...sections,
                        hero_subtitle: {
                          ...getSection("hero_subtitle"),
                          [`content_text_${currentLang}`]: e.target.value,
                        },
                      })
                    }}
                    onBlur={(e) => handleUpdateSection("hero_subtitle", `content_${currentLang}`, e.target.value)}
                  />
                </div>

                {/* Footer Text */}
                <div>
                  <Label>{menusT.footerText || "Footer Text (EN GUETE!)"}</Label>
                  <Input
                    value={getSection("footer_text")[`content_text_${currentLang}`] || ""}
                    onChange={(e) => {
                      setSections({
                        ...sections,
                        footer_text: {
                          ...getSection("footer_text"),
                          [`content_text_${currentLang}`]: e.target.value,
                        },
                      })
                    }}
                    onBlur={(e) => handleUpdateSection("footer_text", `content_${currentLang}`, e.target.value)}
                  />
                </div>
              </TabsContent>
            </Tabs>

            {/* Hero Images */}
            <div className="space-y-3">
              <Label className="flex items-center gap-2">
                <ImageIcon className="h-4 w-4" />
                {menusT.heroImages || "Hero Images (3 vertical images at top)"}
              </Label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[1, 2, 3].map((num) => (
                  <div key={num}>
                    <Label className="text-xs text-gray-500">
                      {menusT.image || "Image"} {num}
                    </Label>
                    <Input
                      placeholder={`/images/menus/pizz${num}_vertical.jpg`}
                      value={getSection("hero_images")[`image_url_${num}`] || ""}
                      onChange={(e) => {
                        setSections({
                          ...sections,
                          hero_images: {
                            ...getSection("hero_images"),
                            [`image_url_${num}`]: e.target.value,
                          },
                        })
                      }}
                      onBlur={(e) => handleUpdateSection("hero_images", `image_url_${num}`, e.target.value)}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Side Images */}
            <div className="space-y-3">
              <Label className="flex items-center gap-2">
                <ImageIcon className="h-4 w-4" />
                {menusT.sideImages || "Side Images (images in yellow section)"}
              </Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[1, 2].map((num) => (
                  <div key={num}>
                    <Label className="text-xs text-gray-500">
                      {menusT.sideImage || "Side Image"} {num}
                    </Label>
                    <Input
                      placeholder={`/images/menus/pizz${num + 3}_vertical.jpg`}
                      value={getSection("side_images")[`image_url_${num}`] || ""}
                      onChange={(e) => {
                        setSections({
                          ...sections,
                          side_images: {
                            ...getSection("side_images"),
                            [`image_url_${num}`]: e.target.value,
                          },
                        })
                      }}
                      onBlur={(e) => handleUpdateSection("side_images", `image_url_${num}`, e.target.value)}
                    />
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Menu Items */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>
                {menusT.menuItems || "Menu Items (Pizzas)"} - {menuItems.length} {menusT.items || "items"}
              </CardTitle>
              <Button className="bg-green-600 hover:bg-green-700" onClick={() => setNewItem({})}>
                <Plus className="mr-2 h-4 w-4" />
                {menusT.addItem || "Add Item"}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {newItem && (
                <Card className="border-green-500 border-2">
                  <CardContent className="pt-6">
                    <Tabs defaultValue="de" className="space-y-4">
                      <TabsList>
                        <TabsTrigger value="de">Deutsch (DE)</TabsTrigger>
                        <TabsTrigger value="en">English (EN)</TabsTrigger>
                        <TabsTrigger value="pt">Português (PT)</TabsTrigger>
                      </TabsList>

                      <TabsContent value="de" className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label>{menusT.name || "Name"} (DE) *</Label>
                            <Input
                              placeholder="e.g., Margherita"
                              value={newItem.name_de || ""}
                              onChange={(e) => setNewItem({ ...newItem, name_de: e.target.value })}
                            />
                          </div>
                          <div>
                            <Label>{menusT.price || "Price"} (CHF) *</Label>
                            <Input
                              type="number"
                              step="0.01"
                              placeholder="e.g., 13.00"
                              value={newItem.price || ""}
                              onChange={(e) => setNewItem({ ...newItem, price: Number.parseFloat(e.target.value) })}
                            />
                          </div>
                        </div>
                        <div>
                          <Label>{menusT.ingredients || "Ingredients"} (DE) *</Label>
                          <Textarea
                            placeholder="e.g., Tomatensauce, Mozzarella, Oregano"
                            value={newItem.ingredients_de || ""}
                            onChange={(e) => setNewItem({ ...newItem, ingredients_de: e.target.value })}
                            rows={2}
                          />
                        </div>
                      </TabsContent>

                      <TabsContent value="en" className="space-y-4">
                        <div>
                          <Label>{menusT.name || "Name"} (EN)</Label>
                          <Input
                            placeholder="e.g., Margherita"
                            value={newItem.name_en || ""}
                            onChange={(e) => setNewItem({ ...newItem, name_en: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label>{menusT.ingredients || "Ingredients"} (EN)</Label>
                          <Textarea
                            placeholder="e.g., Tomato sauce, Mozzarella, Oregano"
                            value={newItem.ingredients_en || ""}
                            onChange={(e) => setNewItem({ ...newItem, ingredients_en: e.target.value })}
                            rows={2}
                          />
                        </div>
                      </TabsContent>

                      <TabsContent value="pt" className="space-y-4">
                        <div>
                          <Label>{menusT.name || "Name"} (PT)</Label>
                          <Input
                            placeholder="e.g., Margherita"
                            value={newItem.name_pt || ""}
                            onChange={(e) => setNewItem({ ...newItem, name_pt: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label>{menusT.ingredients || "Ingredients"} (PT)</Label>
                          <Textarea
                            placeholder="e.g., Molho de tomate, Mozzarella, Orégano"
                            value={newItem.ingredients_pt || ""}
                            onChange={(e) => setNewItem({ ...newItem, ingredients_pt: e.target.value })}
                            rows={2}
                          />
                        </div>
                      </TabsContent>
                    </Tabs>

                    <div className="flex gap-2 mt-4">
                      <Button onClick={handleCreateMenuItem} className="bg-green-600">
                        <Save className="mr-2 h-4 w-4" />
                        {menusT.create || "Create"}
                      </Button>
                      <Button variant="outline" onClick={() => setNewItem(null)}>
                        {menusT.cancel || "Cancel"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {menuItems.map((item) => (
                <Card key={item.id}>
                  <CardContent className="pt-6">
                    {editingItem?.id === item.id ? (
                      <Tabs defaultValue="de" className="space-y-4">
                        <TabsList>
                          <TabsTrigger value="de">Deutsch (DE)</TabsTrigger>
                          <TabsTrigger value="en">English (EN)</TabsTrigger>
                          <TabsTrigger value="pt">Português (PT)</TabsTrigger>
                        </TabsList>

                        <TabsContent value="de" className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label>{menusT.name || "Name"} (DE)</Label>
                              <Input
                                value={editingItem.name_de || ""}
                                onChange={(e) => setEditingItem({ ...editingItem, name_de: e.target.value })}
                              />
                            </div>
                            <div>
                              <Label>{menusT.price || "Price"} (CHF)</Label>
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
                            <Label>{menusT.ingredients || "Ingredients"} (DE)</Label>
                            <Textarea
                              value={editingItem.ingredients_de || ""}
                              onChange={(e) => setEditingItem({ ...editingItem, ingredients_de: e.target.value })}
                              rows={2}
                            />
                          </div>
                        </TabsContent>

                        <TabsContent value="en" className="space-y-4">
                          <div>
                            <Label>{menusT.name || "Name"} (EN)</Label>
                            <Input
                              value={editingItem.name_en || ""}
                              onChange={(e) => setEditingItem({ ...editingItem, name_en: e.target.value })}
                            />
                          </div>
                          <div>
                            <Label>{menusT.ingredients || "Ingredients"} (EN)</Label>
                            <Textarea
                              value={editingItem.ingredients_en || ""}
                              onChange={(e) => setEditingItem({ ...editingItem, ingredients_en: e.target.value })}
                              rows={2}
                            />
                          </div>
                        </TabsContent>

                        <TabsContent value="pt" className="space-y-4">
                          <div>
                            <Label>{menusT.name || "Name"} (PT)</Label>
                            <Input
                              value={editingItem.name_pt || ""}
                              onChange={(e) => setEditingItem({ ...editingItem, name_pt: e.target.value })}
                            />
                          </div>
                          <div>
                            <Label>{menusT.ingredients || "Ingredients"} (PT)</Label>
                            <Textarea
                              value={editingItem.ingredients_pt || ""}
                              onChange={(e) => setEditingItem({ ...editingItem, ingredients_pt: e.target.value })}
                              rows={2}
                            />
                          </div>
                        </TabsContent>

                        <div className="flex gap-2">
                          <Button onClick={() => handleUpdateMenuItem(editingItem)} className="bg-green-600">
                            <Save className="mr-2 h-4 w-4" />
                            {menusT.save || "Save"}
                          </Button>
                          <Button variant="outline" onClick={() => setEditingItem(null)}>
                            {menusT.cancel || "Cancel"}
                          </Button>
                        </div>
                      </Tabs>
                    ) : (
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-baseline gap-2 mb-2">
                            <span className="text-lg font-bold text-red-700">
                              {String(item.display_order).padStart(2, "0")}. {item.name_de}
                            </span>
                            <span className="text-lg font-bold text-red-700">{Number(item.price).toFixed(0)} CHF</span>
                          </div>
                          <p className="text-sm text-gray-600">{item.ingredients_de}</p>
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

              {menuItems.length === 0 && !newItem && (
                <div className="text-center py-12 text-gray-500">
                  <p>{menusT.noItems || 'No menu items yet. Click "Add Item" to create your first pizza!'}</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
