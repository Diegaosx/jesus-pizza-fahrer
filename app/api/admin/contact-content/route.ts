import { NextResponse } from "next/server"
import { query } from "@/lib/db"

export const dynamic = "force-dynamic"

export async function GET() {
  try {
    // Fetch all contact page content
    const results = await query(
      `SELECT section_key, content_de, content_en, content_pt
       FROM page_content 
       WHERE page_key = 'kontakt'
       ORDER BY section_key`,
    )

    // Transform array of rows into a flat object with _de, _en, _pt suffixes
    const content: Record<string, string> = {}
    results.forEach((row: { section_key: string; content_de: string; content_en: string; content_pt: string }) => {
      content[`${row.section_key}_de`] = row.content_de
      content[`${row.section_key}_en`] = row.content_en
      content[`${row.section_key}_pt`] = row.content_pt
    })

    return NextResponse.json(content)
  } catch (error) {
    console.error("[v0] Error fetching admin contact content:", error)
    return NextResponse.json({ error: "Failed to fetch contact content" }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const data = await request.json()

    // Extract unique section keys from the data
    const sectionKeys = new Set<string>()
    Object.keys(data).forEach((key) => {
      const sectionKey = key.replace(/_de$|_en$|_pt$/, "")
      sectionKeys.add(sectionKey)
    })

    // Update each section
    for (const sectionKey of sectionKeys) {
      const contentDe = data[`${sectionKey}_de`]
      const contentEn = data[`${sectionKey}_en`]
      const contentPt = data[`${sectionKey}_pt`]

      await query(
        `UPDATE page_content SET
          content_de = $1,
          content_en = $2,
          content_pt = $3,
          updated_at = CURRENT_TIMESTAMP
        WHERE page_key = 'kontakt' AND section_key = $4`,
        [contentDe, contentEn, contentPt, sectionKey],
      )
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Error updating admin contact content:", error)
    return NextResponse.json({ error: "Failed to update contact content" }, { status: 500 })
  }
}
