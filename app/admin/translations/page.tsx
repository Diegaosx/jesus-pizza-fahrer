"use client"

import { AdminLayout } from "@/components/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Languages, Pencil, Trash2 } from "lucide-react"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"

interface Translation {
  id: number
  translation_key: string
  value_de: string
  value_en: string
  value_pt: string
  category: string
  created_at: string
}

export default function TranslationsManagement() {
  const [translations, setTranslations] = useState<Translation[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTranslations()
  }, [])

  const fetchTranslations = async () => {
    try {
      const response = await fetch("/api/translations")
      const data = await response.json()
      setTranslations(data.translations || [])
    } catch (error) {
      console.error("[v0] Error fetching translations:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Gerenciar Traduções</h1>
            <p className="text-gray-500 mt-1">Gerencie as traduções do site em DE, EN e PT-BR</p>
          </div>
          <Button>
            <Languages className="h-4 w-4 mr-2" />
            Adicionar Tradução
          </Button>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Languages className="h-5 w-5 text-purple-600" />
              <CardTitle>Traduções do Sistema</CardTitle>
            </div>
            <CardDescription>
              {loading ? "Carregando..." : `${translations.length} traduções cadastradas`}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-8 text-gray-500">Carregando traduções...</div>
            ) : translations.length === 0 ? (
              <div className="text-center py-8 text-gray-500">Nenhuma tradução encontrada</div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Chave</TableHead>
                      <TableHead>Alemão (DE)</TableHead>
                      <TableHead>Inglês (EN)</TableHead>
                      <TableHead>Português (PT)</TableHead>
                      <TableHead>Categoria</TableHead>
                      <TableHead className="text-right">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {translations.map((translation) => (
                      <TableRow key={translation.id}>
                        <TableCell className="font-mono text-sm">{translation.translation_key}</TableCell>
                        <TableCell>{translation.value_de}</TableCell>
                        <TableCell>{translation.value_en}</TableCell>
                        <TableCell>{translation.value_pt}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{translation.category}</Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button variant="ghost" size="icon">
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon">
                              <Trash2 className="h-4 w-4 text-red-600" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
