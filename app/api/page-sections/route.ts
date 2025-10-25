import { NextResponse } from "next/server"
import { Pool } from "pg"

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const pageSlug = searchParams.get("page_slug")

    if (!pageSlug) {
      return NextResponse.json({ error: "page_slug is required" }, { status: 400 })
    }

    const result = await pool.query("SELECT * FROM page_sections WHERE page_slug = $1 ORDER BY display_order ASC", [
      pageSlug,
    ])

    return NextResponse.json({ sections: result.rows })
  } catch (error) {
    console.error("Error fetching page sections:", error)
    return NextResponse.json({ error: "Failed to fetch page sections" }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json()
    const { page_slug, section_key, content_text, image_url_1, image_url_2, image_url_3 } = body

    const result = await pool.query(
      `UPDATE page_sections 
       SET content_text = $1, image_url_1 = $2, image_url_2 = $3, image_url_3 = $4
       WHERE page_slug = $5 AND section_key = $6
       RETURNING *`,
      [content_text, image_url_1, image_url_2, image_url_3, page_slug, section_key],
    )

    if (result.rows.length === 0) {
      return NextResponse.json({ error: "Section not found" }, { status: 404 })
    }

    return NextResponse.json({ section: result.rows[0] })
  } catch (error) {
    console.error("Error updating page section:", error)
    return NextResponse.json({ error: "Failed to update page section" }, { status: 500 })
  }
}
