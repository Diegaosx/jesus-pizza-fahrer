import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      customerName,
      customerPhone,
      deliveryStreet,
      deliveryNumber,
      deliveryNeighborhood,
      deliveryCity,
      notes,
      items,
      totalAmount,
    } = body

    // Generate order number
    const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`

    // Insert order
    const orderResult = await query(
      `INSERT INTO orders (
        order_number,
        customer_name,
        customer_phone,
        delivery_street,
        delivery_number,
        delivery_neighborhood,
        delivery_city,
        total_amount,
        notes,
        status
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
      RETURNING id`,
      [
        orderNumber,
        customerName,
        customerPhone,
        deliveryStreet,
        deliveryNumber,
        deliveryNeighborhood || "",
        deliveryCity,
        totalAmount,
        notes || "",
        "pending",
      ],
    )

    const orderId = orderResult[0].id

    // Insert order items
    for (const item of items) {
      await query(
        `INSERT INTO order_items (
          order_id,
          product_id,
          product_name_de,
          quantity,
          unit_price,
          size,
          total_price
        ) VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [orderId, item.id, item.name, item.quantity, item.price, item.size || "32cm", item.price * item.quantity],
      )
    }

    return NextResponse.json({ success: true, orderNumber, orderId })
  } catch (error) {
    console.error("[v0] Error creating order:", error)
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status")

    let orders
    if (status) {
      orders = await query(
        `SELECT 
          o.*,
          json_agg(
            json_build_object(
              'id', oi.id,
              'product_name', oi.product_name_de,
              'quantity', oi.quantity,
              'unit_price', oi.unit_price,
              'size', oi.size,
              'total_price', oi.total_price
            )
          ) as items
        FROM orders o
        LEFT JOIN order_items oi ON o.id = oi.order_id
        WHERE o.status = $1
        GROUP BY o.id
        ORDER BY o.created_at DESC`,
        [status],
      )
    } else {
      orders = await query(
        `SELECT 
          o.*,
          json_agg(
            json_build_object(
              'id', oi.id,
              'product_name', oi.product_name_de,
              'quantity', oi.quantity,
              'unit_price', oi.unit_price,
              'size', oi.size,
              'total_price', oi.total_price
            )
          ) as items
        FROM orders o
        LEFT JOIN order_items oi ON o.id = oi.order_id
        GROUP BY o.id
        ORDER BY o.created_at DESC`,
      )
    }

    return NextResponse.json(orders)
  } catch (error) {
    console.error("[v0] Error fetching orders:", error)
    return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 })
  }
}
