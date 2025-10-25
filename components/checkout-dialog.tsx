"use client"

import type React from "react"
import { useEffect, useState } from "react"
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
import { type Language, getTranslation } from "@/lib/i18n"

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
  currentLang: Language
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
const WHATSAPP_NUMBER = "41765931127"

export function CheckoutDialog({
  open,
  onOpenChange,
  cartItems,
  total,
  onCheckoutComplete,
  currentLang,
}: CheckoutDialogProps) {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [formData, setFormData] = useState({
    customerName: "",
    customerPhone: "",
    deliveryStreet: "",
    deliveryNumber: "",
    deliveryNeighborhood: "",
    deliveryCity: "Oerlingen",
    notes: "",
  })

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent))
    }
    checkMobile()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validate minimum order
    if (total < MINIMUM_ORDER) {
      toast({
        title: getTranslation(currentLang, "error"),
        description: `${getTranslation(currentLang, "minimumOrder")} CHF ${MINIMUM_ORDER.toFixed(2)}`,
        variant: "destructive",
      })
      return
    }

    // Validate required fields
    if (!formData.customerName || !formData.customerPhone || !formData.deliveryStreet || !formData.deliveryNumber) {
      toast({
        title: getTranslation(currentLang, "error"),
        description: getTranslation(currentLang, "fillRequired"),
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

      const message = generateWhatsAppMessage(orderNumber, formData, cartItems, total)
      const whatsappBaseUrl = isMobile ? "https://api.whatsapp.com/send" : "https://web.whatsapp.com/send"
      const whatsappUrl = `${whatsappBaseUrl}?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(message)}`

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
        title: getTranslation(currentLang, "success"),
        description: `${getTranslation(currentLang, "orderCreated")} #${orderNumber}`,
      })

      onOpenChange(false)
    } catch (error) {
      console.error("[v0] Error creating order:", error)
      toast({
        title: getTranslation(currentLang, "error"),
        description: getTranslation(currentLang, "orderError"),
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const generateWhatsAppMessage = (orderNumber: string, data: typeof formData, items: CartItem[], total: number) => {
    let message = `🍕 *NEUE BESTELLUNG - JESUS PIZZAFAHRER* 🍕\n\n`
    message += `📋 *Bestellung:* #${orderNumber}\n\n`
    message += `👤 *Kunde:* ${data.customerName}\n`
    message += `📱 *WhatsApp:* ${data.customerPhone}\n\n`
    message += `📍 *Lieferadresse:*\n`
    message += `   ${data.deliveryStreet}, ${data.deliveryNumber}\n`
    if (data.deliveryNeighborhood) message += `   ${data.deliveryNeighborhood}\n`
    message += `   ${data.deliveryCity}\n\n`
    message += `━━━━━━━━━━━━━━━━━━━━\n\n`
    message += `🛒 *BESTELLTE ARTIKEL:*\n\n`

    items.forEach((item, index) => {
      const emoji = ["1️⃣", "2️⃣", "3️⃣", "4️⃣", "5️⃣", "6️⃣", "7️⃣", "8️⃣", "9️⃣", "🔟"][index] || "▪️"
      message += `${emoji} *${item.name}*\n`
      message += `   Menge: ${item.quantity}x\n`
      message += `   Preis: CHF ${(item.price * item.quantity).toFixed(2)}\n\n`
    })

    message += `━━━━━━━━━━━━━━━━━━━━\n`
    message += `💰 *GESAMTBETRAG: CHF ${total.toFixed(2)}*\n`
    message += `━━━━━━━━━━━━━━━━━━━━\n\n`

    if (data.notes) {
      message += `📝 *Anmerkungen:* ${data.notes}\n\n`
    }

    message += `⏰ *Öffnungszeiten:* Donnerstag und Freitag 17:30-21:00 Uhr\n`
    message += `📞 *Kontakt:* Telefon, SMS und WhatsApp\n\n`
    message += `✅ *Bitte bestätigen Sie meine Bestellung!*`

    return message
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{getTranslation(currentLang, "checkout")}</DialogTitle>
          <DialogDescription>
            {getTranslation(currentLang, "fillCheckout")} {getTranslation(currentLang, "minimumOrder")}: CHF{" "}
            {MINIMUM_ORDER.toFixed(2)}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="customerName">{getTranslation(currentLang, "fullName")} *</Label>
              <Input
                id="customerName"
                value={formData.customerName}
                onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                placeholder={getTranslation(currentLang, "yourName")}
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
              <Label htmlFor="deliveryStreet">{getTranslation(currentLang, "street")} *</Label>
              <Input
                id="deliveryStreet"
                value={formData.deliveryStreet}
                onChange={(e) => setFormData({ ...formData, deliveryStreet: e.target.value })}
                placeholder={getTranslation(currentLang, "streetName")}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="deliveryNumber">{getTranslation(currentLang, "number")} *</Label>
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
              <Label htmlFor="deliveryNeighborhood">{getTranslation(currentLang, "neighborhood")}</Label>
              <Input
                id="deliveryNeighborhood"
                value={formData.deliveryNeighborhood}
                onChange={(e) => setFormData({ ...formData, deliveryNeighborhood: e.target.value })}
                placeholder={getTranslation(currentLang, "neighborhoodName")}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="deliveryCity">{getTranslation(currentLang, "city")} *</Label>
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
            <Label htmlFor="notes">{getTranslation(currentLang, "notes")}</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder={getTranslation(currentLang, "orderNotes")}
              rows={3}
            />
          </div>

          <div className="bg-muted p-4 rounded-lg">
            <div className="flex justify-between items-center mb-2">
              <span className="font-semibold">{getTranslation(currentLang, "orderTotal")}:</span>
              <span className="text-2xl font-bold text-primary">CHF {total.toFixed(2)}</span>
            </div>
            {total < MINIMUM_ORDER && (
              <p className="text-sm text-destructive">
                {getTranslation(currentLang, "missing")} CHF {(MINIMUM_ORDER - total).toFixed(2)}{" "}
                {getTranslation(currentLang, "forMinimum")}
              </p>
            )}
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              {getTranslation(currentLang, "cancel")}
            </Button>
            <Button
              type="submit"
              disabled={loading || total < MINIMUM_ORDER}
              className="bg-green-600 hover:bg-green-700"
            >
              {loading ? getTranslation(currentLang, "processing") : getTranslation(currentLang, "sendOrder")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
