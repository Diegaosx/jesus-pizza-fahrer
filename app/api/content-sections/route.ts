import { NextResponse } from "next/server"
import { query } from "@/lib/db"
import { getCurrentUser } from "@/lib/auth"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const pageId = searchParams.get("pageId")

    let sections
    if (pageId) {
      sections = await query(
        `SELECT * FROM content_sections WHERE page_id = $1 AND is_active = true ORDER BY section_order ASC`,
        [pageId],
      )
    } else {
      sections = await query(`SELECT * FROM content_sections WHERE is_active = true ORDER BY section_order ASC`)
    }

    return NextResponse.json({ sections })
  } catch (error) {
    console.error("[v0] Get content sections error:", error)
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
      page_id,
      section_key,
      section_type,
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
      section_order,
    } = await request.json()

    const result = await query(
      `INSERT INTO content_sections 
       (page_id, section_key, section_type, title_de, title_en, title_pt, content_de, content_en, content_pt, 
        button_text_de, button_text_en, button_text_pt, button_link, section_order) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14) 
       RETURNING *`,
      [
        page_id,
        section_key,
        section_type,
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
        section_order,
      ],
    )

    return NextResponse.json({ section: result[0] })
  } catch (error) {
    console.error("[v0] Create content section error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
