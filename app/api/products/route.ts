import { NextResponse } from "next/server"
import { query } from "@/lib/db"
import { getCurrentUser } from "@/lib/auth"

export async function GET() {
  try {
    const products = await query(`
      SELECT 
        id, name_de, name_en, name_pt, 
        description_de, description_en, description_pt,
        ingredients_de, ingredients_en, ingredients_pt,
        CAST(price AS DECIMAL(10,2)) as price,
        CAST(price_family AS DECIMAL(10,2)) as price_family,
        currency, category, image_url, is_active, display_order,
        CASE 
          WHEN category = 'PIZZAS' THEN 1
          WHEN category = 'EXTRAS' THEN 2
          WHEN category = 'SALADA' THEN 3
          WHEN category = 'BEBIDAS' THEN 4
          WHEN category = 'SOBREMESA' THEN 5
          ELSE 6
        END as category_order
      FROM products 
      WHERE is_active = true 
      ORDER BY category_order ASC, display_order ASC
    `)

    const productsWithNumbers = products.map((p) => ({
      ...p,
      price: Number(p.price),
      price_family: p.price_family ? Number(p.price_family) : null,
    }))

    return NextResponse.json({ products: productsWithNumbers })
  } catch (error) {
    console.error("[v0] Get products error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const {
      name_de,
      name_en,
      name_pt,
      description_de,
      description_en,
      description_pt,
      ingredients_de,
      ingredients_en,
      ingredients_pt,
      price,
      price_family,
      category,
      image_url,
      display_order,
    } = await request.json()

    const result = await query(
      `INSERT INTO products (name_de, name_en, name_pt, description_de, description_en, description_pt, 
                             ingredients_de, ingredients_en, ingredients_pt, price, price_family, category, 
                             image_url, display_order) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14) 
       RETURNING *`,
      [
        name_de,
        name_en,
        name_pt,
        description_de,
        description_en,
        description_pt,
        ingredients_de,
        ingredients_en,
        ingredients_pt,
        price,
        price_family,
        category,
        image_url,
        display_order,
      ],
    )

    return NextResponse.json({ product: result[0] })
  } catch (error) {
    console.error("[v0] Create product error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
