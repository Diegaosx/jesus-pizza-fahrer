import { NextResponse } from "next/server"
import { query, queryOne } from "@/lib/db"

export const dynamic = "force-dynamic"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const pageKey = searchParams.get("page_key")
    const sectionKey = searchParams.get("section_key")

    if (!pageKey || !sectionKey) {
      return NextResponse.json({ error: "Missing page_key or section_key" }, { status: 400 })
    }

    const result = await queryOne(
      `SELECT * FROM page_content 
       WHERE page_key = $1 AND section_key = $2`,
      [pageKey, sectionKey],
    )

    return NextResponse.json(result || null)
  } catch (error) {
    console.error("[v0] Error fetching page content:", error)
    return NextResponse.json({ error: "Failed to fetch page content" }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const data = await request.json()

    const result = await query(
      `UPDATE page_content SET
        content_de = $1,
        content_en = $2,
        content_pt = $3,
        updated_at = CURRENT_TIMESTAMP
      WHERE page_key = $4 AND section_key = $5
      RETURNING *`,
      [data.content_de, data.content_en, data.content_pt, data.page_key, data.section_key],
    )

    if (!result || result.length === 0) {
      return NextResponse.json({ error: "Page content not found or not updated" }, { status: 404 })
    }

    return NextResponse.json(result[0])
  } catch (error) {
    console.error("[v0] Error updating page content:", error)
    return NextResponse.json({ error: "Failed to update page content" }, { status: 500 })
  }
}
