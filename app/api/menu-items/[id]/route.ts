import { NextResponse } from "next/server"
import { Pool } from "pg"

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const body = await request.json()
    const {
      item_number,
      name_de,
      name_en,
      name_pt,
      price,
      ingredients_de,
      ingredients_en,
      ingredients_pt,
      display_order,
      is_active,
    } = body

    const result = await pool.query(
      `UPDATE menu_items 
       SET item_number = $1, name_de = $2, name_en = $3, name_pt = $4, 
           price = $5, ingredients_de = $6, ingredients_en = $7, ingredients_pt = $8,
           display_order = $9, is_active = $10
       WHERE id = $11
       RETURNING *`,
      [
        item_number,
        name_de,
        name_en,
        name_pt,
        price,
        ingredients_de,
        ingredients_en,
        ingredients_pt,
        display_order,
        is_active,
        params.id,
      ],
    )

    if (result.rows.length === 0) {
      return NextResponse.json({ error: "Menu item not found" }, { status: 404 })
    }

    return NextResponse.json({ menuItem: result.rows[0] })
  } catch (error) {
    console.error("Error updating menu item:", error)
    return NextResponse.json({ error: "Failed to update menu item" }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const result = await pool.query("DELETE FROM menu_items WHERE id = $1 RETURNING *", [params.id])

    if (result.rows.length === 0) {
      return NextResponse.json({ error: "Menu item not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting menu item:", error)
    return NextResponse.json({ error: "Failed to delete menu item" }, { status: 500 })
  }
}
