import { NextResponse } from "next/server"
import { Pool } from "pg"

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const lang = searchParams.get("lang") || "de"

    const result = await pool.query(
      "SELECT * FROM menu_items WHERE is_active = true ORDER BY display_order ASC, item_number ASC",
    )

    const menuItems = result.rows.map((row) => {
      const nameField = `name_${lang}`
      const ingredientsField = `ingredients_${lang}`
      return {
        ...row,
        name: row[nameField] || row.name_de || row.name || "",
        ingredients: row[ingredientsField] || row.ingredients_de || row.ingredients || "",
      }
    })

    return NextResponse.json({ menuItems })
  } catch (error) {
    console.error("Error fetching menu items:", error)
    return NextResponse.json({ error: "Failed to fetch menu items" }, { status: 500 })
  }
}

export async function POST(request: Request) {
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
    } = body

    const result = await pool.query(
      `INSERT INTO menu_items (item_number, name, name_de, name_en, name_pt, price, ingredients, ingredients_de, ingredients_en, ingredients_pt, display_order)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
       RETURNING *`,
      [
        item_number,
        name_de,
        name_de,
        name_en,
        name_pt,
        price,
        ingredients_de,
        ingredients_de,
        ingredients_en,
        ingredients_pt,
        display_order || 0,
      ],
    )

    return NextResponse.json({ menuItem: result.rows[0] })
  } catch (error) {
    console.error("Error creating menu item:", error)
    return NextResponse.json({ error: "Failed to create menu item" }, { status: 500 })
  }
}
