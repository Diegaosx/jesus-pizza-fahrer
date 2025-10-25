import { sql } from "@vercel/postgres"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const pageKey = searchParams.get("page_key")
    const sectionKey = searchParams.get("section_key")

    if (!pageKey || !sectionKey) {
      return NextResponse.json({ error: "Missing page_key or section_key" }, { status: 400 })
    }

    const result = await sql`
      SELECT * FROM page_content 
      WHERE page_key = ${pageKey} AND section_key = ${sectionKey}
    `

    return NextResponse.json(result.rows[0] || null)
  } catch (error) {
    console.error("[v0] Error fetching page content:", error)
    return NextResponse.json({ error: "Failed to fetch page content" }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const data = await request.json()

    const result = await sql`
      UPDATE page_content SET
        content_de = ${data.content_de},
        content_en = ${data.content_en},
        content_pt = ${data.content_pt},
        updated_at = CURRENT_TIMESTAMP
      WHERE page_key = ${data.page_key} AND section_key = ${data.section_key}
      RETURNING *
    `

    return NextResponse.json(result.rows[0])
  } catch (error) {
    console.error("[v0] Error updating page content:", error)
    return NextResponse.json({ error: "Failed to update page content" }, { status: 500 })
  }
}
