"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { useToast } from "@/hooks/use-toast"
import { useAdminLanguage } from "@/contexts/admin-language-context"

interface Page {
  id?: number
  slug: string
  title_de: string
  title_en: string
  title_pt: string
  is_active: boolean
  menu_order: number
}

interface PageFormDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  page?: Page | null
  onSuccess: () => void
}

export function PageFormDialog({ open, onOpenChange, page, onSuccess }: PageFormDialogProps) {
  const { t } = useAdminLanguage()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState<Page>({
    slug: "",
    title_de: "",
    title_en: "",
    title_pt: "",
    is_active: true,
    menu_order: 0,
  })

  useEffect(() => {
    if (page) {
      setFormData(page)
    } else {
      setFormData({
        slug: "",
        title_de: "",
        title_en: "",
        title_pt: "",
        is_active: true,
        menu_order: 0,
      })
    }
  }, [page, open])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const url = page ? `/api/pages/${page.id}` : "/api/pages"
      const method = page ? "PUT" : "POST"

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (!response.ok) throw new Error("Failed to save page")

      toast({
        title: t("common.success"),
        description: page ? t("pageForm.pageUpdated") : t("pageForm.pageCreated"),
      })

      onSuccess()
      onOpenChange(false)
    } catch (error) {
      toast({
        title: t("common.error"),
        description: t("pageForm.failedToSavePage"),
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{page ? t("pageForm.editPage") : t("pageForm.createPage")}</DialogTitle>
          <DialogDescription>
            {page ? t("pageForm.editPageDescription") : t("pageForm.createPageDescription")}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div>
              <Label htmlFor="slug">{t("pageForm.slug")}</Label>
              <Input
                id="slug"
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                placeholder="startseite"
                required
              />
              <p className="text-xs text-gray-500 mt-1">{t("pageForm.slugHelp")}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="title_de">{t("pageForm.titleDE")}</Label>
                <Input
                  id="title_de"
                  value={formData.title_de}
                  onChange={(e) => setFormData({ ...formData, title_de: e.target.value })}
                  placeholder="Startseite"
                  required
                />
              </div>

              <div>
                <Label htmlFor="title_en">{t("pageForm.titleEN")}</Label>
                <Input
                  id="title_en"
                  value={formData.title_en}
                  onChange={(e) => setFormData({ ...formData, title_en: e.target.value })}
                  placeholder="Home"
                  required
                />
              </div>

              <div>
                <Label htmlFor="title_pt">{t("pageForm.titlePT")}</Label>
                <Input
                  id="title_pt"
                  value={formData.title_pt}
                  onChange={(e) => setFormData({ ...formData, title_pt: e.target.value })}
                  placeholder="Início"
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="menu_order">{t("pageForm.menuOrder")}</Label>
              <Input
                id="menu_order"
                type="number"
                value={formData.menu_order}
                onChange={(e) => setFormData({ ...formData, menu_order: Number.parseInt(e.target.value) })}
                min="0"
                required
              />
              <p className="text-xs text-gray-500 mt-1">{t("pageForm.menuOrderHelp")}</p>
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="is_active"
                checked={formData.is_active}
                onCheckedChange={(checked) => setFormData({ ...formData, is_active: checked })}
              />
              <Label htmlFor="is_active">{t("pageForm.activePage")}</Label>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={isLoading}>
              {t("common.cancel")}
            </Button>
            <Button type="submit" disabled={isLoading} className="bg-green-600 hover:bg-green-700">
              {isLoading ? t("pageForm.saving") : t("common.save")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
