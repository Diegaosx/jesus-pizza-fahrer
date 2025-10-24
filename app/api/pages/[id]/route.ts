import { NextResponse } from "next/server"
import { query } from "@/lib/db"
import { getCurrentUser } from "@/lib/auth"

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const page = await query(`SELECT * FROM pages WHERE id = $1`, [params.id])

    if (page.length === 0) {
      return NextResponse.json({ error: "Page not found" }, { status: 404 })
    }

    return NextResponse.json({ page: page[0] })
  } catch (error) {
    console.error("[v0] Get page error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { slug, title_de, title_en, title_pt, is_active, menu_order } = await request.json()

    const result = await query(
      `UPDATE pages 
       SET slug = $1, title_de = $2, title_en = $3, title_pt = $4, is_active = $5, menu_order = $6 
       WHERE id = $7 
       RETURNING *`,
      [slug, title_de, title_en, title_pt, is_active, menu_order, params.id],
    )

    if (result.length === 0) {
      return NextResponse.json({ error: "Page not found" }, { status: 404 })
    }

    return NextResponse.json({ page: result[0] })
  } catch (error) {
    console.error("[v0] Update page error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    await query(`DELETE FROM pages WHERE id = $1`, [params.id])
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Delete page error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
