import { NextResponse } from "next/server"
import { query } from "@/lib/db"
import { getCurrentUser } from "@/lib/auth"

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const {
      title_de,
      title_en,
      title_pt,
      content_de,
      content_en,
      content_pt,
      button_text_de,
      button_text_en,
      button_text_pt,
      button_link,
      is_active,
    } = await request.json()

    const result = await query(
      `UPDATE content_sections 
       SET title_de = $1, title_en = $2, title_pt = $3, content_de = $4, content_en = $5, content_pt = $6,
           button_text_de = $7, button_text_en = $8, button_text_pt = $9, button_link = $10, is_active = $11
       WHERE id = $12 
       RETURNING *`,
      [
        title_de,
        title_en,
        title_pt,
        content_de,
        content_en,
        content_pt,
        button_text_de,
        button_text_en,
        button_text_pt,
        button_link,
        is_active,
        params.id,
      ],
    )

    if (result.length === 0) {
      return NextResponse.json({ error: "Content section not found" }, { status: 404 })
    }

    return NextResponse.json({ section: result[0] })
  } catch (error) {
    console.error("[v0] Update content section error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    await query(`DELETE FROM content_sections WHERE id = $1`, [params.id])
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Delete content section error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
