"use client"

import type React from "react"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"

interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
  size?: string
}

interface CheckoutDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  cartItems: CartItem[]
  total: number
  onCheckoutComplete: (orderNumber: string) => void
}

const DELIVERY_CITIES = [
  "Oerlingen",
  "Rudolfingen",
  "Trüllikon",
  "Truttikon",
  "Ossingen",
  "Kleinandelfingen",
  "Andelfingen",
  "Benken",
  "Marthalen",
]

const MINIMUM_ORDER = 20.0

export function CheckoutDialog({ open, onOpenChange, cartItems, total, onCheckoutComplete }: CheckoutDialogProps) {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    customerName: "",
    customerPhone: "",
    deliveryStreet: "",
    deliveryNumber: "",
    deliveryNeighborhood: "",
    deliveryCity: "Oerlingen",
    notes: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validate minimum order
    if (total < MINIMUM_ORDER) {
      toast({
        title: "Pedido mínimo não atingido",
        description: `O pedido mínimo é CHF ${MINIMUM_ORDER.toFixed(2)}`,
        variant: "destructive",
      })
      return
    }

    // Validate required fields
    if (!formData.customerName || !formData.customerPhone || !formData.deliveryStreet || !formData.deliveryNumber) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha todos os campos obrigatórios",
        variant: "destructive",
      })
      return
    }

    setLoading(true)

    try {
      // Create order in database
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          items: cartItems,
          totalAmount: total,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to create order")
      }

      const { orderNumber } = await response.json()

      // Generate WhatsApp message
      const message = generateWhatsAppMessage(orderNumber, formData, cartItems, total)
      const whatsappUrl = `https://wa.me/41${formData.customerPhone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`

      // Open WhatsApp
      window.open(whatsappUrl, "_blank")

      // Call completion callback
      onCheckoutComplete(orderNumber)

      // Reset form
      setFormData({
        customerName: "",
        customerPhone: "",
        deliveryStreet: "",
        deliveryNumber: "",
        deliveryNeighborhood: "",
        deliveryCity: "Oerlingen",
        notes: "",
      })

      toast({
        title: "Pedido criado!",
        description: `Pedido #${orderNumber} criado com sucesso`,
      })

      onOpenChange(false)
    } catch (error) {
      console.error("Error creating order:", error)
      toast({
        title: "Erro",
        description: "Erro ao criar pedido. Tente novamente.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const generateWhatsAppMessage = (orderNumber: string, data: typeof formData, items: CartItem[], total: number) => {
    let message = `🍕 *Novo Pedido #${orderNumber}*\n\n`
    message += `👤 *Cliente:* ${data.customerName}\n`
    message += `📱 *Telefone:* ${data.customerPhone}\n\n`
    message += `📍 *Endereço de Entrega:*\n`
    message += `${data.deliveryStreet}, ${data.deliveryNumber}\n`
    if (data.deliveryNeighborhood) message += `${data.deliveryNeighborhood}\n`
    message += `${data.deliveryCity}\n\n`
    message += `🛒 *Itens do Pedido:*\n`

    items.forEach((item) => {
      message += `• ${item.quantity}x ${item.name}`
      if (item.size) message += ` (${item.size})`
      message += ` - CHF ${(item.price * item.quantity).toFixed(2)}\n`
    })

    message += `\n💰 *Total: CHF ${total.toFixed(2)}*\n`

    if (data.notes) {
      message += `\n📝 *Observações:* ${data.notes}\n`
    }

    message += `\n⏰ Horário de funcionamento: Quinta e Sexta 17:30-21:00`

    return message
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Finalizar Pedido</DialogTitle>
          <DialogDescription>
            Preencha seus dados para finalizar o pedido. Pedido mínimo: CHF {MINIMUM_ORDER.toFixed(2)}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="customerName">Nome Completo *</Label>
              <Input
                id="customerName"
                value={formData.customerName}
                onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                placeholder="Seu nome"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="customerPhone">WhatsApp *</Label>
              <Input
                id="customerPhone"
                value={formData.customerPhone}
                onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
                placeholder="+41 79 123 45 67"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="col-span-2 space-y-2">
              <Label htmlFor="deliveryStreet">Rua *</Label>
              <Input
                id="deliveryStreet"
                value={formData.deliveryStreet}
                onChange={(e) => setFormData({ ...formData, deliveryStreet: e.target.value })}
                placeholder="Nome da rua"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="deliveryNumber">Número *</Label>
              <Input
                id="deliveryNumber"
                value={formData.deliveryNumber}
                onChange={(e) => setFormData({ ...formData, deliveryNumber: e.target.value })}
                placeholder="123"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="deliveryNeighborhood">Bairro</Label>
              <Input
                id="deliveryNeighborhood"
                value={formData.deliveryNeighborhood}
                onChange={(e) => setFormData({ ...formData, deliveryNeighborhood: e.target.value })}
                placeholder="Nome do bairro"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="deliveryCity">Cidade *</Label>
              <Select
                value={formData.deliveryCity}
                onValueChange={(value) => setFormData({ ...formData, deliveryCity: value })}
              >
                <SelectTrigger id="deliveryCity">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {DELIVERY_CITIES.map((city) => (
                    <SelectItem key={city} value={city}>
                      {city}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Observações</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Alguma observação sobre o pedido?"
              rows={3}
            />
          </div>

          <div className="bg-muted p-4 rounded-lg">
            <div className="flex justify-between items-center mb-2">
              <span className="font-semibold">Total do Pedido:</span>
              <span className="text-2xl font-bold text-primary">CHF {total.toFixed(2)}</span>
            </div>
            {total < MINIMUM_ORDER && (
              <p className="text-sm text-destructive">
                Faltam CHF {(MINIMUM_ORDER - total).toFixed(2)} para atingir o pedido mínimo
              </p>
            )}
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit" disabled={loading || total < MINIMUM_ORDER}>
              {loading ? "Processando..." : "Enviar Pedido via WhatsApp"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
