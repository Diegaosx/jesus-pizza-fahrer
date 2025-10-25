import { NextResponse } from "next/server"
import { query } from "@/lib/db"

export const dynamic = "force-dynamic"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const lang = searchParams.get("lang") || "de"

    // Fetch all contact page content for the specified language
    const results = await query(
      `SELECT section_key, 
        CASE 
          WHEN $1 = 'de' THEN content_de
          WHEN $1 = 'en' THEN content_en
          WHEN $1 = 'pt' THEN content_pt
          ELSE content_de
        END as content
       FROM page_content 
       WHERE page_key = 'kontakt'`,
      [lang],
    )

    // Transform array of rows into a single object
    const content: Record<string, string> = {}
    results.forEach((row: { section_key: string; content: string }) => {
      content[row.section_key] = row.content
    })

    return NextResponse.json(content)
  } catch (error) {
    console.error("[v0] Error fetching contact content:", error)
    return NextResponse.json({ error: "Failed to fetch contact content" }, { status: 500 })
  }
}
