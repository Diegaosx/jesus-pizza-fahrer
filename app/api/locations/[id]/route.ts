import { sql } from "@vercel/postgres"
import { NextResponse } from "next/server"

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const data = await request.json()
    const id = params.id

    const result = await sql`
      UPDATE locations SET
        day_order = ${data.day_order},
        day_key = ${data.day_key},
        title_de = ${data.title_de},
        title_en = ${data.title_en},
        title_pt = ${data.title_pt},
        address = ${data.address},
        location_de = ${data.location_de},
        location_en = ${data.location_en},
        location_pt = ${data.location_pt},
        hours_de = ${data.hours_de},
        hours_en = ${data.hours_en},
        hours_pt = ${data.hours_pt},
        whatsapp_number = ${data.whatsapp_number},
        whatsapp_text_de = ${data.whatsapp_text_de},
        whatsapp_text_en = ${data.whatsapp_text_en},
        whatsapp_text_pt = ${data.whatsapp_text_pt},
        button_text_de = ${data.button_text_de},
        button_text_en = ${data.button_text_en},
        button_text_pt = ${data.button_text_pt},
        map_embed_url = ${data.map_embed_url},
        background_color = ${data.background_color},
        is_active = ${data.is_active},
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ${id}
      RETURNING *
    `

    return NextResponse.json(result.rows[0])
  } catch (error) {
    console.error("[v0] Error updating location:", error)
    return NextResponse.json({ error: "Failed to update location" }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const id = params.id

    await sql`DELETE FROM locations WHERE id = ${id}`

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Error deleting location:", error)
    return NextResponse.json({ error: "Failed to delete location" }, { status: 500 })
  }
}
