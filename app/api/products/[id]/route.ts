import { NextResponse } from "next/server"
import { query } from "@/lib/db"
import { getCurrentUser } from "@/lib/auth"

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const product = await query(`SELECT * FROM products WHERE id = $1`, [params.id])

    if (!product || product.length === 0) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 })
    }

    return NextResponse.json({ product: product[0] })
  } catch (error) {
    console.error("[v0] Get product error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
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
      is_active,
      display_order,
    } = await request.json()

    const result = await query(
      `UPDATE products 
       SET name_de = $1, name_en = $2, name_pt = $3, 
           description_de = $4, description_en = $5, description_pt = $6,
           ingredients_de = $7, ingredients_en = $8, ingredients_pt = $9,
           price = $10, price_family = $11, category = $12, 
           image_url = $13, is_active = $14, display_order = $15,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $16 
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
        is_active,
        display_order,
        params.id,
      ],
    )

    if (!result || result.length === 0) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 })
    }

    return NextResponse.json({ product: result[0] })
  } catch (error) {
    console.error("[v0] Update product error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const result = await query(`DELETE FROM products WHERE id = $1 RETURNING *`, [params.id])

    if (!result || result.length === 0) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 })
    }

    return NextResponse.json({ message: "Product deleted successfully" })
  } catch (error) {
    console.error("[v0] Delete product error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
