import { NextResponse } from "next/server"
import { query } from "@/lib/db"
import { getCurrentUser } from "@/lib/auth"

export async function GET() {
  try {
    const translations = await query(`SELECT * FROM translations ORDER BY category, translation_key`)
    return NextResponse.json({ translations })
  } catch (error) {
    console.error("[v0] Get translations error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { translation_key, value_de, value_en, value_pt, category } = await request.json()

    const result = await query(
      `INSERT INTO translations (translation_key, value_de, value_en, value_pt, category) 
       VALUES ($1, $2, $3, $4, $5) 
       RETURNING *`,
      [translation_key, value_de, value_en, value_pt, category],
    )

    return NextResponse.json({ translation: result[0] })
  } catch (error) {
    console.error("[v0] Create translation error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
