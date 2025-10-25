"use client"

import { useState, useEffect } from "react"
import { AdminLayout } from "@/components/admin-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Edit, Trash2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { PageFormDialog } from "@/components/page-form-dialog"
import { useAdminLanguage } from "@/contexts/admin-language-context"

interface Page {
  id: number
  slug: string
  title_de: string
  title_en: string
  title_pt: string
  is_active: boolean
  menu_order: number
}

export default function PagesManagement() {
  const { t } = useAdminLanguage()
  const [pages, setPages] = useState<Page[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [selectedPage, setSelectedPage] = useState<Page | null>(null)
  const { toast } = useToast()

  useEffect(() => {
    fetchPages()
  }, [])

  const fetchPages = async () => {
    try {
      const response = await fetch("/api/pages")
      const data = await response.json()
      setPages(data.pages)
    } catch (error) {
      toast({
        title: t("common.error"),
        description: t("pageForm.failedToLoadPages"),
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm(t("pageForm.confirmDeletePage"))) return

    try {
      const response = await fetch(`/api/pages/${id}`, { method: "DELETE" })
      if (!response.ok) throw new Error("Failed to delete")

      toast({
        title: t("common.success"),
        description: t("pageForm.pageDeleted"),
      })
      fetchPages()
    } catch (error) {
      toast({
        title: t("common.error"),
        description: t("pageForm.failedToDeletePage"),
        variant: "destructive",
      })
    }
  }

  const handleEdit = (page: Page) => {
    setSelectedPage(page)
    setDialogOpen(true)
  }

  const handleCreate = () => {
    setSelectedPage(null)
    setDialogOpen(true)
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">{t("pageForm.pagesManagement")}</h1>
            <p className="text-gray-500 mt-1">{t("pageForm.pagesManagementDescription")}</p>
          </div>
          <Button className="bg-green-600 hover:bg-green-700" onClick={handleCreate}>
            <Plus className="mr-2 h-4 w-4" />
            {t("pageForm.addPage")}
          </Button>
        </div>

        {isLoading ? (
          <div className="text-center py-12">{t("common.loading")}</div>
        ) : (
          <div className="grid gap-4">
            {pages.map((page) => (
              <Card key={page.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{page.title_de}</CardTitle>
                      <p className="text-sm text-gray-500 mt-1">/{page.slug}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2 py-1 text-xs rounded-full ${
                          page.is_active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {page.is_active ? t("pageForm.active") : t("pageForm.inactive")}
                      </span>
                      <Button variant="outline" size="sm" onClick={() => handleEdit(page)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleDelete(page.id)}>
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="font-medium">DE:</span> {page.title_de}
                    </div>
                    <div>
                      <span className="font-medium">EN:</span> {page.title_en}
                    </div>
                    <div>
                      <span className="font-medium">PT:</span> {page.title_pt}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        <PageFormDialog open={dialogOpen} onOpenChange={setDialogOpen} page={selectedPage} onSuccess={fetchPages} />
      </div>
    </AdminLayout>
  )
}
