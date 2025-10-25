import { NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const data = await request.json()
    const id = params.id

    const result = await query(
      `UPDATE locations SET
        day_order = $1,
        day_key = $2,
        title_de = $3,
        title_en = $4,
        title_pt = $5,
        address = $6,
        location_de = $7,
        location_en = $8,
        location_pt = $9,
        hours_de = $10,
        hours_en = $11,
        hours_pt = $12,
        whatsapp_number = $13,
        whatsapp_text_de = $14,
        whatsapp_text_en = $15,
        whatsapp_text_pt = $16,
        button_text_de = $17,
        button_text_en = $18,
        button_text_pt = $19,
        map_embed_url = $20,
        background_color = $21,
        is_active = $22,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = $23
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
        id,
      ],
    )

    return NextResponse.json(result[0])
  } catch (error) {
    console.error("[v0] Error updating location:", error)
    return NextResponse.json({ error: "Failed to update location" }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const id = params.id

    await query(`DELETE FROM locations WHERE id = $1`, [id])

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Error deleting location:", error)
    return NextResponse.json({ error: "Failed to delete location" }, { status: 500 })
  }
}
