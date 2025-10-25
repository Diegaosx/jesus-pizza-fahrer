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

interface MenuItem {
  id: number
  name: string
  price: number
  description: string
  display_order: number
  is_active: boolean
}

interface PageSection {
  id?: number
  section_key: string
  content: string
}

export default function MenusManagement() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [sections, setSections] = useState<PageSection[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null)
  const [newItem, setNewItem] = useState<Partial<MenuItem> | null>(null)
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

      console.log("[v0] Menu data:", menuData)
      console.log("[v0] Sections data:", sectionsData)

      setMenuItems(menuData.menuItems || [])
      setSections(sectionsData.sections || [])
    } catch (error) {
      console.error("[v0] Error fetching data:", error)
      toast({
        title: "Error",
        description: "Failed to load menu data",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleUpdateSection = async (sectionKey: string, value: string) => {
    try {
      const response = await fetch("/api/page-sections", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          page_slug: "menus",
          section_key: sectionKey,
          content: value,
        }),
      })

      if (!response.ok) throw new Error("Failed to update")

      toast({
        title: "Success",
        description: "Section updated successfully",
      })

      fetchData()
    } catch (error) {
      console.error("[v0] Error updating section:", error)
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
      console.error("[v0] Error updating menu item:", error)
      toast({
        title: "Error",
        description: "Failed to update menu item",
        variant: "destructive",
      })
    }
  }

  const handleCreateMenuItem = async () => {
    if (!newItem?.name || !newItem?.price || !newItem?.description) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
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
          display_order: menuItems.length + 1,
          is_active: true,
        }),
      })

      if (!response.ok) throw new Error("Failed to create")

      toast({
        title: "Success",
        description: "Menu item created successfully",
      })

      setNewItem(null)
      fetchData()
    } catch (error) {
      console.error("[v0] Error creating menu item:", error)
      toast({
        title: "Error",
        description: "Failed to create menu item",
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
      console.error("[v0] Error deleting menu item:", error)
      toast({
        title: "Error",
        description: "Failed to delete menu item",
        variant: "destructive",
      })
    }
  }

  const getSection = (key: string, defaultValue = "") => {
    return sections.find((s) => s.section_key === key)?.content || defaultValue
  }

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
                value={getSection("hero_title", "MENÜS")}
                onChange={(e) => {
                  const updated = sections.map((s) =>
                    s.section_key === "hero_title" ? { ...s, content: e.target.value } : s,
                  )
                  setSections(updated)
                }}
                onBlur={(e) => handleUpdateSection("hero_title", e.target.value)}
              />
            </div>

            {/* Hero Subtitle */}
            <div>
              <Label>Hero Subtitle (PIZZA)</Label>
              <Input
                value={getSection("hero_subtitle", "PIZZA")}
                onChange={(e) => {
                  const updated = sections.map((s) =>
                    s.section_key === "hero_subtitle" ? { ...s, content: e.target.value } : s,
                  )
                  setSections(updated)
                }}
                onBlur={(e) => handleUpdateSection("hero_subtitle", e.target.value)}
              />
            </div>

            {/* Footer Text */}
            <div>
              <Label>Footer Text (EN GUETE!)</Label>
              <Input
                value={getSection("footer_text", "EN GUETE!")}
                onChange={(e) => {
                  const updated = sections.map((s) =>
                    s.section_key === "footer_text" ? { ...s, content: e.target.value } : s,
                  )
                  setSections(updated)
                }}
                onBlur={(e) => handleUpdateSection("footer_text", e.target.value)}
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
                  <div key={num}>
                    <Label className="text-xs text-gray-500">Image {num}</Label>
                    <Input
                      placeholder={`/images/menus/pizz${num}_vertical.jpg`}
                      value={getSection(`hero_image_${num}`, `/images/menus/pizz${num}_vertical.jpg`)}
                      onChange={(e) => {
                        const updated = sections.map((s) =>
                          s.section_key === `hero_image_${num}` ? { ...s, content: e.target.value } : s,
                        )
                        setSections(updated)
                      }}
                      onBlur={(e) => handleUpdateSection(`hero_image_${num}`, e.target.value)}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Side Images */}
            <div className="space-y-3">
              <Label className="flex items-center gap-2">
                <ImageIcon className="h-4 w-4" />
                Side Images (images in yellow section)
              </Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[1, 2].map((num) => (
                  <div key={num}>
                    <Label className="text-xs text-gray-500">Side Image {num}</Label>
                    <Input
                      placeholder={`/images/menus/pizz${num + 3}_vertical.jpg`}
                      value={getSection(`side_image_${num}`, `/images/menus/pizz${num + 3}_vertical.jpg`)}
                      onChange={(e) => {
                        const updated = sections.map((s) =>
                          s.section_key === `side_image_${num}` ? { ...s, content: e.target.value } : s,
                        )
                        setSections(updated)
                      }}
                      onBlur={(e) => handleUpdateSection(`side_image_${num}`, e.target.value)}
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
              <CardTitle>Menu Items (Pizzas) - {menuItems.length} items</CardTitle>
              <Button className="bg-green-600 hover:bg-green-700" onClick={() => setNewItem({})}>
                <Plus className="mr-2 h-4 w-4" />
                Add Item
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {newItem && (
                <Card className="border-green-500 border-2">
                  <CardContent className="pt-6">
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Name *</Label>
                          <Input
                            placeholder="e.g., Margherita"
                            value={newItem.name || ""}
                            onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label>Price (CHF) *</Label>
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
                        <Label>Ingredients *</Label>
                        <Textarea
                          placeholder="e.g., Tomatensauce, Mozzarella, Oregano"
                          value={newItem.description || ""}
                          onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                          rows={2}
                        />
                      </div>
                      <div className="flex gap-2">
                        <Button onClick={handleCreateMenuItem} className="bg-green-600">
                          <Save className="mr-2 h-4 w-4" />
                          Create
                        </Button>
                        <Button variant="outline" onClick={() => setNewItem(null)}>
                          Cancel
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {menuItems.map((item) => (
                <Card key={item.id}>
                  <CardContent className="pt-6">
                    {editingItem?.id === item.id ? (
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label>Name</Label>
                            <Input
                              value={editingItem.name}
                              onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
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
                          <Label>Ingredients</Label>
                          <Textarea
                            value={editingItem.description}
                            onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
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
                            <span className="text-lg font-bold text-red-700">
                              {String(item.display_order).padStart(2, "0")}. {item.name}
                            </span>
                            <span className="text-lg font-bold text-red-700">{Number(item.price).toFixed(0)} CHF</span>
                          </div>
                          <p className="text-sm text-gray-600">{item.description}</p>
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
                  <p>No menu items yet. Click "Add Item" to create your first pizza!</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
