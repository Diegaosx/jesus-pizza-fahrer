import { NextResponse } from "next/server"
import { query } from "@/lib/db"
import { getCurrentUser } from "@/lib/auth"

export async function GET() {
  try {
    const pages = await query(
      `SELECT id, slug, title_de, title_en, title_pt, is_active, menu_order, created_at, updated_at 
       FROM pages 
       ORDER BY menu_order ASC`,
    )
    return NextResponse.json({ pages })
  } catch (error) {
    console.error("[v0] Get pages error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { slug, title_de, title_en, title_pt, is_active, menu_order } = await request.json()

    const result = await query(
      `INSERT INTO pages (slug, title_de, title_en, title_pt, is_active, menu_order) 
       VALUES ($1, $2, $3, $4, $5, $6) 
       RETURNING *`,
      [slug, title_de, title_en, title_pt, is_active, menu_order],
    )

    return NextResponse.json({ page: result[0] })
  } catch (error) {
    console.error("[v0] Create page error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
