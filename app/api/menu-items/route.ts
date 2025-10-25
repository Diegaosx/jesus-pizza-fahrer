import { NextResponse } from "next/server"
import { Pool } from "pg"

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

export async function GET() {
  try {
    const result = await pool.query(
      "SELECT * FROM menu_items WHERE is_active = true ORDER BY display_order ASC, item_number ASC",
    )

    return NextResponse.json({ menuItems: result.rows })
  } catch (error) {
    console.error("Error fetching menu items:", error)
    return NextResponse.json({ error: "Failed to fetch menu items" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { item_number, name, price, ingredients, display_order } = body

    const result = await pool.query(
      `INSERT INTO menu_items (item_number, name, price, ingredients, display_order)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [item_number, name, price, ingredients, display_order || 0],
    )

    return NextResponse.json({ menuItem: result.rows[0] })
  } catch (error) {
    console.error("Error creating menu item:", error)
    return NextResponse.json({ error: "Failed to create menu item" }, { status: 500 })
  }
}
