"use client"

import { useState, useEffect } from "react"
import { AdminLayout } from "@/components/admin-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { useAdminLanguage } from "@/contexts/admin-language-context"
import { Package, Phone, MapPin, Calendar, DollarSign } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface OrderItem {
  id: number
  product_name: string
  quantity: number
  unit_price: number
  size: string
  total_price: number
}

interface Order {
  id: number
  order_number: string
  customer_name: string
  customer_phone: string
  delivery_street: string
  delivery_number: string
  delivery_neighborhood: string
  delivery_city: string
  total_amount: number
  notes: string
  status: string
  created_at: string
  items: OrderItem[]
}

const STATUS_COLORS = {
  pending: "bg-yellow-100 text-yellow-800",
  confirmed: "bg-blue-100 text-blue-800",
  preparing: "bg-purple-100 text-purple-800",
  delivering: "bg-orange-100 text-orange-800",
  completed: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
}

export default function OrdersManagement() {
  const { t } = useAdminLanguage()
  const translations = t || {}
  const ordersT = translations.orders || {}
  const commonT = translations.common || {}

  const [orders, setOrders] = useState<Order[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const { toast } = useToast()

  useEffect(() => {
    fetchOrders()
  }, [filterStatus])

  const fetchOrders = async () => {
    try {
      const url = filterStatus === "all" ? "/api/orders" : `/api/orders?status=${filterStatus}`

      const response = await fetch(url)
      const data = await response.json()
      setOrders(data)
    } catch (error) {
      toast({
        title: "Erro",
        description: "Falha ao carregar pedidos",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const updateOrderStatus = async (orderId: number, newStatus: string) => {
    try {
      const response = await fetch(`/api/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      })

      if (!response.ok) throw new Error("Update failed")

      toast({
        title: ordersT.statusUpdated || "Status Updated",
        description: ordersT.statusUpdatedDesc || "The order status has been successfully updated.",
      })

      fetchOrders()
    } catch (error) {
      toast({
        title: commonT.error || "Error",
        description: ordersT.updateError || "Failed to update order status.",
        variant: "destructive",
      })
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">{ordersT.title || "Manage Orders"}</h1>
            <p className="text-gray-500 mt-1">{ordersT.subtitle || "View and manage all received orders"}</p>
          </div>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder={ordersT.filterStatus || "Filter by status"} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{ordersT.allOrders || "All orders"}</SelectItem>
              <SelectItem value="pending">{ordersT.pending || "Pending"}</SelectItem>
              <SelectItem value="confirmed">{ordersT.confirmed || "Confirmed"}</SelectItem>
              <SelectItem value="preparing">{ordersT.preparing || "Preparing"}</SelectItem>
              <SelectItem value="delivering">{ordersT.delivering || "Delivering"}</SelectItem>
              <SelectItem value="completed">{ordersT.completed || "Completed"}</SelectItem>
              <SelectItem value="cancelled">{ordersT.cancelled || "Cancelled"}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {isLoading ? (
          <div className="text-center py-12">{ordersT.loading || "Loading orders..."}</div>
        ) : orders.length === 0 ? (
          <div className="text-center py-12 text-gray-500">{ordersT.noOrders || "No orders found"}</div>
        ) : (
          <div className="grid gap-6">
            {orders.map((order) => (
              <Card key={order.id} className="overflow-hidden">
                <CardHeader className="bg-gray-50 border-b">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-xl">
                        {ordersT.order || "Order"} #{order.order_number}
                      </CardTitle>
                      <div className="flex items-center gap-2 mt-2 text-sm text-gray-600">
                        <Calendar className="h-4 w-4" />
                        {formatDate(order.created_at)}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <Badge className={STATUS_COLORS[order.status as keyof typeof STATUS_COLORS]}>
                        {(ordersT[order.status as keyof typeof ordersT] as string) || order.status}
                      </Badge>
                      <Select value={order.status} onValueChange={(value) => updateOrderStatus(order.id, value)}>
                        <SelectTrigger className="w-[160px]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pending">{ordersT.pending || "Pending"}</SelectItem>
                          <SelectItem value="confirmed">{ordersT.confirmed || "Confirmed"}</SelectItem>
                          <SelectItem value="preparing">{ordersT.preparing || "Preparing"}</SelectItem>
                          <SelectItem value="delivering">{ordersT.delivering || "Delivering"}</SelectItem>
                          <SelectItem value="completed">{ordersT.completed || "Completed"}</SelectItem>
                          <SelectItem value="cancelled">{ordersT.cancelled || "Cancelled"}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Customer Info */}
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-semibold mb-3 flex items-center gap-2">
                          <Phone className="h-4 w-4" />
                          {ordersT.customerInfo || "Customer Information"}
                        </h3>
                        <div className="space-y-2 text-sm">
                          <p>
                            <span className="font-medium">{ordersT.name || "Name"}:</span> {order.customer_name}
                          </p>
                          <p>
                            <span className="font-medium">{ordersT.whatsapp || "WhatsApp"}:</span>{" "}
                            <a
                              href={`https://wa.me/${order.customer_phone.replace(/\D/g, "")}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-green-600 hover:underline"
                            >
                              {order.customer_phone}
                            </a>
                          </p>
                        </div>
                      </div>

                      <div>
                        <h3 className="font-semibold mb-3 flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          {ordersT.deliveryAddress || "Delivery Address"}
                        </h3>
                        <div className="text-sm space-y-1">
                          <p>
                            {order.delivery_street}, {order.delivery_number}
                          </p>
                          {order.delivery_neighborhood && <p>{order.delivery_neighborhood}</p>}
                          <p>{order.delivery_city}</p>
                        </div>
                      </div>

                      {order.notes && (
                        <div>
                          <h3 className="font-semibold mb-2">{ordersT.observations || "Observations"}</h3>
                          <p className="text-sm text-gray-600">{order.notes}</p>
                        </div>
                      )}
                    </div>

                    {/* Order Items */}
                    <div>
                      <h3 className="font-semibold mb-3 flex items-center gap-2">
                        <Package className="h-4 w-4" />
                        {ordersT.orderItems || "Order Items"}
                      </h3>
                      <div className="space-y-3">
                        {order.items.map((item) => (
                          <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div className="flex-1">
                              <p className="font-medium">{item.product_name}</p>
                              <p className="text-sm text-gray-600">
                                {item.size} • CHF {Number(item.unit_price).toFixed(2)}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm text-gray-600">
                                {ordersT.quantity || "Qty"}: {item.quantity}
                              </p>
                              <p className="font-semibold">CHF {Number(item.total_price).toFixed(2)}</p>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 pt-4 border-t">
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-semibold flex items-center gap-2">
                            <DollarSign className="h-5 w-5" />
                            {ordersT.total || "Total"}
                          </span>
                          <span className="text-2xl font-bold text-green-600">
                            CHF {Number(order.total_amount).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  )
}
