import { NextResponse } from "next/server"
import { Pool } from "pg"

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

export const dynamic = "force-dynamic"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const pageSlug = searchParams.get("page_slug")
    const lang = searchParams.get("lang") || "de"

    if (!pageSlug) {
      return NextResponse.json({ error: "page_slug is required" }, { status: 400 })
    }

    const result = await pool.query("SELECT * FROM page_sections WHERE page_slug = $1 ORDER BY display_order ASC", [
      pageSlug,
    ])

    const sections = result.rows.map((row) => {
      const contentField = `content_text_${lang}`
      return {
        ...row,
        content: row[contentField] || row.content_text_de || row.content_text || "",
      }
    })

    return NextResponse.json({ sections })
  } catch (error) {
    console.error("Error fetching page sections:", error)
    return NextResponse.json({ error: "Failed to fetch page sections" }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json()
    const {
      page_slug,
      section_key,
      content,
      content_de,
      content_en,
      content_pt,
      image_url_1,
      image_url_2,
      image_url_3,
    } = body

    const updates: string[] = []
    const values: any[] = []
    let paramIndex = 1

    if (content_de !== undefined) {
      updates.push(`content_text_de = $${paramIndex++}`)
      values.push(content_de)
    }
    if (content_en !== undefined) {
      updates.push(`content_text_en = $${paramIndex++}`)
      values.push(content_en)
    }
    if (content_pt !== undefined) {
      updates.push(`content_text_pt = $${paramIndex++}`)
      values.push(content_pt)
    }
    if (content !== undefined && !content_de && !content_en && !content_pt) {
      // Fallback to old 'content' field, save to German
      updates.push(`content_text_de = $${paramIndex++}`)
      values.push(content)
    }
    if (image_url_1 !== undefined) {
      updates.push(`image_url_1 = $${paramIndex++}`)
      values.push(image_url_1)
    }
    if (image_url_2 !== undefined) {
      updates.push(`image_url_2 = $${paramIndex++}`)
      values.push(image_url_2)
    }
    if (image_url_3 !== undefined) {
      updates.push(`image_url_3 = $${paramIndex++}`)
      values.push(image_url_3)
    }

    if (updates.length === 0) {
      return NextResponse.json({ error: "No fields to update" }, { status: 400 })
    }

    values.push(page_slug, section_key)

    const query = `
      UPDATE page_sections 
      SET ${updates.join(", ")}
      WHERE page_slug = $${paramIndex++} AND section_key = $${paramIndex++}
      RETURNING *
    `

    const result = await pool.query(query, values)

    if (result.rows.length === 0) {
      return NextResponse.json({ error: "Section not found" }, { status: 404 })
    }

    return NextResponse.json({ section: result.rows[0] })
  } catch (error) {
    console.error("Error updating page section:", error)
    return NextResponse.json({ error: "Failed to update page section" }, { status: 500 })
  }
}
