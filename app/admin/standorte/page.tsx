"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Pencil, Trash2, Save, X } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { AdminLayout } from "@/components/admin-layout"

interface Location {
  id: number
  day_order: number
  day_key: string
  title_de: string
  title_en: string
  title_pt: string
  address: string
  location_de: string
  location_en: string
  location_pt: string
  hours_de: string
  hours_en: string
  hours_pt: string
  whatsapp_number: string
  whatsapp_text_de: string
  whatsapp_text_en: string
  whatsapp_text_pt: string
  button_text_de: string
  button_text_en: string
  button_text_pt: string
  map_embed_url: string
  background_color: string
  is_active: boolean
}

interface PageContent {
  content_de: string
  content_en: string
  content_pt: string
}

export default function AdminStandortePage() {
  const [locations, setLocations] = useState<Location[]>([])
  const [pageTitle, setPageTitle] = useState<PageContent>({
    content_de: "",
    content_en: "",
    content_pt: "",
  })
  const [subtitle, setSubtitle] = useState<PageContent>({
    content_de: "",
    content_en: "",
    content_pt: "",
  })
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editingPageTitle, setEditingPageTitle] = useState(false)
  const [editingSubtitle, setEditingSubtitle] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    fetchData()
  }, [])

  async function fetchData() {
    try {
      const locationsRes = await fetch("/api/locations")
      const locationsData = await locationsRes.json()
      if (Array.isArray(locationsData)) {
        setLocations(locationsData)
      } else {
        console.error("[v0] Locations data is not an array:", locationsData)
        setLocations([])
      }

      const titleRes = await fetch("/api/page-content?page_key=standorte&section_key=title")
      const titleData = await titleRes.json()
      if (titleData) {
        setPageTitle({
          content_de: titleData.content_de,
          content_en: titleData.content_en,
          content_pt: titleData.content_pt,
        })
      }

      const subtitleRes = await fetch("/api/page-content?page_key=standorte&section_key=subtitle")
      const subtitleData = await subtitleRes.json()
      if (subtitleData) {
        setSubtitle({
          content_de: subtitleData.content_de,
          content_en: subtitleData.content_en,
          content_pt: subtitleData.content_pt,
        })
      }
    } catch (error) {
      console.error("[v0] Error fetching data:", error)
      setLocations([])
      toast({
        title: "Erro",
        description: "Falha ao carregar dados",
        variant: "destructive",
      })
    }
  }

  async function handleSaveLocation(location: Location) {
    try {
      const res = await fetch(`/api/locations/${location.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(location),
      })

      if (res.ok) {
        toast({
          title: "Sucesso",
          description: "Localização atualizada",
        })
        setEditingId(null)
        fetchData()
      }
    } catch (error) {
      console.error("[v0] Error saving location:", error)
      toast({
        title: "Erro",
        description: "Falha ao salvar localização",
        variant: "destructive",
      })
    }
  }

  async function handleDeleteLocation(id: number) {
    if (!confirm("Tem certeza que deseja excluir esta localização?")) return

    try {
      const res = await fetch(`/api/locations/${id}`, {
        method: "DELETE",
      })

      if (res.ok) {
        toast({
          title: "Sucesso",
          description: "Localização excluída",
        })
        fetchData()
      }
    } catch (error) {
      console.error("[v0] Error deleting location:", error)
      toast({
        title: "Erro",
        description: "Falha ao excluir localização",
        variant: "destructive",
      })
    }
  }

  async function handleSavePageTitle() {
    try {
      const res = await fetch("/api/page-content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          page_key: "standorte",
          section_key: "title",
          ...pageTitle,
        }),
      })

      if (res.ok) {
        toast({
          title: "Sucesso",
          description: "Título atualizado",
        })
        setEditingPageTitle(false)
      }
    } catch (error) {
      console.error("[v0] Error saving page title:", error)
      toast({
        title: "Erro",
        description: "Falha ao salvar título",
        variant: "destructive",
      })
    }
  }

  async function handleSaveSubtitle() {
    try {
      const res = await fetch("/api/page-content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          page_key: "standorte",
          section_key: "subtitle",
          ...subtitle,
        }),
      })

      if (res.ok) {
        toast({
          title: "Sucesso",
          description: "Subtítulo atualizado",
        })
        setEditingSubtitle(false)
      }
    } catch (error) {
      console.error("[v0] Error saving subtitle:", error)
      toast({
        title: "Erro",
        description: "Falha ao salvar subtítulo",
        variant: "destructive",
      })
    }
  }

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Gerenciar Standorte</h1>

        {/* Page Title Section */}
        <Card className="mb-8">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Título da Página</CardTitle>
            {!editingPageTitle ? (
              <Button onClick={() => setEditingPageTitle(true)} variant="outline" size="sm">
                <Pencil className="h-4 w-4 mr-2" />
                Editar
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button onClick={handleSavePageTitle} size="sm">
                  <Save className="h-4 w-4 mr-2" />
                  Salvar
                </Button>
                <Button onClick={() => setEditingPageTitle(false)} variant="outline" size="sm">
                  <X className="h-4 w-4 mr-2" />
                  Cancelar
                </Button>
              </div>
            )}
          </CardHeader>
          <CardContent>
            {editingPageTitle ? (
              <Tabs defaultValue="de" className="w-full">
                <TabsList>
                  <TabsTrigger value="de">Alemão</TabsTrigger>
                  <TabsTrigger value="en">Inglês</TabsTrigger>
                  <TabsTrigger value="pt">Português</TabsTrigger>
                </TabsList>
                <TabsContent value="de">
                  <Input
                    value={pageTitle.content_de}
                    onChange={(e) => setPageTitle({ ...pageTitle, content_de: e.target.value })}
                    placeholder="Título em alemão"
                  />
                </TabsContent>
                <TabsContent value="en">
                  <Input
                    value={pageTitle.content_en}
                    onChange={(e) => setPageTitle({ ...pageTitle, content_en: e.target.value })}
                    placeholder="Título em inglês"
                  />
                </TabsContent>
                <TabsContent value="pt">
                  <Input
                    value={pageTitle.content_pt}
                    onChange={(e) => setPageTitle({ ...pageTitle, content_pt: e.target.value })}
                    placeholder="Título em português"
                  />
                </TabsContent>
              </Tabs>
            ) : (
              <div className="space-y-2">
                <p>
                  <strong>DE:</strong> {pageTitle.content_de}
                </p>
                <p>
                  <strong>EN:</strong> {pageTitle.content_en}
                </p>
                <p>
                  <strong>PT:</strong> {pageTitle.content_pt}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Subtitle Section */}
        <Card className="mb-8">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Subtítulo da Página</CardTitle>
            {!editingSubtitle ? (
              <Button onClick={() => setEditingSubtitle(true)} variant="outline" size="sm">
                <Pencil className="h-4 w-4 mr-2" />
                Editar
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button onClick={handleSaveSubtitle} size="sm">
                  <Save className="h-4 w-4 mr-2" />
                  Salvar
                </Button>
                <Button onClick={() => setEditingSubtitle(false)} variant="outline" size="sm">
                  <X className="h-4 w-4 mr-2" />
                  Cancelar
                </Button>
              </div>
            )}
          </CardHeader>
          <CardContent>
            {editingSubtitle ? (
              <Tabs defaultValue="de" className="w-full">
                <TabsList>
                  <TabsTrigger value="de">Alemão</TabsTrigger>
                  <TabsTrigger value="en">Inglês</TabsTrigger>
                  <TabsTrigger value="pt">Português</TabsTrigger>
                </TabsList>
                <TabsContent value="de">
                  <Input
                    value={subtitle.content_de}
                    onChange={(e) => setSubtitle({ ...subtitle, content_de: e.target.value })}
                    placeholder="Subtítulo em alemão"
                  />
                </TabsContent>
                <TabsContent value="en">
                  <Input
                    value={subtitle.content_en}
                    onChange={(e) => setSubtitle({ ...subtitle, content_en: e.target.value })}
                    placeholder="Subtítulo em inglês"
                  />
                </TabsContent>
                <TabsContent value="pt">
                  <Input
                    value={subtitle.content_pt}
                    onChange={(e) => setSubtitle({ ...subtitle, content_pt: e.target.value })}
                    placeholder="Subtítulo em português"
                  />
                </TabsContent>
              </Tabs>
            ) : (
              <div className="space-y-2">
                <p>
                  <strong>DE:</strong> {subtitle.content_de}
                </p>
                <p>
                  <strong>EN:</strong> {subtitle.content_en}
                </p>
                <p>
                  <strong>PT:</strong> {subtitle.content_pt}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Locations List */}
        <div className="space-y-6">
          {locations.map((location) => (
            <Card key={location.id}>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>{location.title_de}</CardTitle>
                {editingId !== location.id ? (
                  <div className="flex gap-2">
                    <Button onClick={() => setEditingId(location.id)} variant="outline" size="sm">
                      <Pencil className="h-4 w-4 mr-2" />
                      Editar
                    </Button>
                    <Button onClick={() => handleDeleteLocation(location.id)} variant="destructive" size="sm">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Excluir
                    </Button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <Button onClick={() => handleSaveLocation(location)} size="sm">
                      <Save className="h-4 w-4 mr-2" />
                      Salvar
                    </Button>
                    <Button onClick={() => setEditingId(null)} variant="outline" size="sm">
                      <X className="h-4 w-4 mr-2" />
                      Cancelar
                    </Button>
                  </div>
                )}
              </CardHeader>
              <CardContent>
                {editingId === location.id ? (
                  <LocationEditForm
                    location={location}
                    onChange={(updated) => {
                      setLocations(locations.map((l) => (l.id === updated.id ? updated : l)))
                    }}
                  />
                ) : (
                  <LocationView location={location} />
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AdminLayout>
  )
}

function LocationView({ location }: { location: Location }) {
  return (
    <div className="grid grid-cols-2 gap-4 text-sm">
      <div>
        <p>
          <strong>Endereço:</strong> {location.address}
        </p>
        <p>
          <strong>Local (DE):</strong> {location.location_de}
        </p>
        <p>
          <strong>Horário (DE):</strong> {location.hours_de}
        </p>
        <p>
          <strong>WhatsApp:</strong> {location.whatsapp_number}
        </p>
      </div>
      <div>
        <p>
          <strong>Cor de Fundo:</strong> {location.background_color}
        </p>
        <p>
          <strong>Ordem:</strong> {location.day_order}
        </p>
        <p>
          <strong>Ativo:</strong> {location.is_active ? "Sim" : "Não"}
        </p>
      </div>
    </div>
  )
}

function LocationEditForm({
  location,
  onChange,
}: {
  location: Location
  onChange: (location: Location) => void
}) {
  return (
    <Tabs defaultValue="basic" className="w-full">
      <TabsList>
        <TabsTrigger value="basic">Básico</TabsTrigger>
        <TabsTrigger value="de">Alemão</TabsTrigger>
        <TabsTrigger value="en">Inglês</TabsTrigger>
        <TabsTrigger value="pt">Português</TabsTrigger>
      </TabsList>

      <TabsContent value="basic" className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Ordem</Label>
            <Input
              type="number"
              value={location.day_order}
              onChange={(e) => onChange({ ...location, day_order: Number.parseInt(e.target.value) })}
            />
          </div>
          <div>
            <Label>Chave do Dia</Label>
            <Input value={location.day_key} onChange={(e) => onChange({ ...location, day_key: e.target.value })} />
          </div>
        </div>

        <div>
          <Label>Endereço</Label>
          <Input value={location.address} onChange={(e) => onChange({ ...location, address: e.target.value })} />
        </div>

        <div>
          <Label>Número WhatsApp</Label>
          <Input
            value={location.whatsapp_number}
            onChange={(e) => onChange({ ...location, whatsapp_number: e.target.value })}
          />
        </div>

        <div>
          <Label>Código Embed do Mapa (Google Maps iframe)</Label>
          <Textarea
            value={location.map_embed_url}
            onChange={(e) => onChange({ ...location, map_embed_url: e.target.value })}
            rows={3}
            placeholder="Cole aqui a URL do iframe do Google Maps (ex: https://www.google.com/maps/embed?pb=...)"
          />
          <p className="text-xs text-gray-500 mt-1">
            Para obter o código embed: Abra Google Maps → Compartilhar → Incorporar um mapa → Copie a URL do src
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Cor de Fundo</Label>
            <Select
              value={location.background_color}
              onValueChange={(value) => onChange({ ...location, background_color: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="yellow">Amarelo</SelectItem>
                <SelectItem value="green">Verde</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center space-x-2">
            <Switch
              checked={location.is_active}
              onCheckedChange={(checked) => onChange({ ...location, is_active: checked })}
            />
            <Label>Ativo</Label>
          </div>
        </div>
      </TabsContent>

      <TabsContent value="de" className="space-y-4">
        <div>
          <Label>Título</Label>
          <Input value={location.title_de} onChange={(e) => onChange({ ...location, title_de: e.target.value })} />
        </div>
        <div>
          <Label>Local</Label>
          <Input
            value={location.location_de}
            onChange={(e) => onChange({ ...location, location_de: e.target.value })}
          />
        </div>
        <div>
          <Label>Horário</Label>
          <Input value={location.hours_de} onChange={(e) => onChange({ ...location, hours_de: e.target.value })} />
        </div>
        <div>
          <Label>Texto WhatsApp</Label>
          <Textarea
            value={location.whatsapp_text_de}
            onChange={(e) => onChange({ ...location, whatsapp_text_de: e.target.value })}
          />
        </div>
        <div>
          <Label>Texto do Botão</Label>
          <Input
            value={location.button_text_de}
            onChange={(e) => onChange({ ...location, button_text_de: e.target.value })}
          />
        </div>
      </TabsContent>

      <TabsContent value="en" className="space-y-4">
        <div>
          <Label>Título</Label>
          <Input value={location.title_en} onChange={(e) => onChange({ ...location, title_en: e.target.value })} />
        </div>
        <div>
          <Label>Local</Label>
          <Input
            value={location.location_en}
            onChange={(e) => onChange({ ...location, location_en: e.target.value })}
          />
        </div>
        <div>
          <Label>Horário</Label>
          <Input value={location.hours_en} onChange={(e) => onChange({ ...location, hours_en: e.target.value })} />
        </div>
        <div>
          <Label>Texto WhatsApp</Label>
          <Textarea
            value={location.whatsapp_text_en}
            onChange={(e) => onChange({ ...location, whatsapp_text_en: e.target.value })}
          />
        </div>
        <div>
          <Label>Texto do Botão</Label>
          <Input
            value={location.button_text_en}
            onChange={(e) => onChange({ ...location, button_text_en: e.target.value })}
          />
        </div>
      </TabsContent>

      <TabsContent value="pt" className="space-y-4">
        <div>
          <Label>Título</Label>
          <Input value={location.title_pt} onChange={(e) => onChange({ ...location, title_pt: e.target.value })} />
        </div>
        <div>
          <Label>Local</Label>
          <Input
            value={location.location_pt}
            onChange={(e) => onChange({ ...location, location_pt: e.target.value })}
          />
        </div>
        <div>
          <Label>Horário</Label>
          <Input value={location.hours_pt} onChange={(e) => onChange({ ...location, hours_pt: e.target.value })} />
        </div>
        <div>
          <Label>Texto WhatsApp</Label>
          <Textarea
            value={location.whatsapp_text_pt}
            onChange={(e) => onChange({ ...location, whatsapp_text_pt: e.target.value })}
          />
        </div>
        <div>
          <Label>Texto do Botão</Label>
          <Input
            value={location.button_text_pt}
            onChange={(e) => onChange({ ...location, button_text_pt: e.target.value })}
          />
        </div>
      </TabsContent>
    </Tabs>
  )
}
