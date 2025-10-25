import { NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET() {
  try {
    const locations = await query(`
      SELECT * FROM locations 
      WHERE is_active = true 
      ORDER BY day_order ASC
    `)
    return NextResponse.json(locations)
  } catch (error) {
    console.error("[v0] Error fetching locations:", error)
    return NextResponse.json({ error: "Failed to fetch locations" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json()

    const result = await query(
      `INSERT INTO locations (
        day_order, day_key,
        title_de, title_en, title_pt,
        address,
        location_de, location_en, location_pt,
        hours_de, hours_en, hours_pt,
        whatsapp_number,
        whatsapp_text_de, whatsapp_text_en, whatsapp_text_pt,
        button_text_de, button_text_en, button_text_pt,
        map_embed_url, background_color, is_active
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20, $21, $22
      )
      RETURNING *`,
      [
        data.day_order,
        data.day_key,
        data.title_de,
        data.title_en,
        data.title_pt,
        data.address,
        data.location_de,
        data.location_en,
        data.location_pt,
        data.hours_de,
        data.hours_en,
        data.hours_pt,
        data.whatsapp_number,
        data.whatsapp_text_de,
        data.whatsapp_text_en,
        data.whatsapp_text_pt,
        data.button_text_de,
        data.button_text_en,
        data.button_text_pt,
        data.map_embed_url,
        data.background_color,
        data.is_active,
      ],
    )

    return NextResponse.json(result[0])
  } catch (error) {
    console.error("[v0] Error creating location:", error)
    return NextResponse.json({ error: "Failed to create location" }, { status: 500 })
  }
}
