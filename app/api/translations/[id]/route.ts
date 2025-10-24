import { NextResponse } from "next/server"
import { query } from "@/lib/db"
import { getCurrentUser } from "@/lib/auth"

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { value_de, value_en, value_pt, category } = await request.json()

    const result = await query(
      `UPDATE translations 
       SET value_de = $1, value_en = $2, value_pt = $3, category = $4
       WHERE id = $5 
       RETURNING *`,
      [value_de, value_en, value_pt, category, params.id],
    )

    if (result.length === 0) {
      return NextResponse.json({ error: "Translation not found" }, { status: 404 })
    }

    return NextResponse.json({ translation: result[0] })
  } catch (error) {
    console.error("[v0] Update translation error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
