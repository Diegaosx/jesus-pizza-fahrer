import { type NextRequest, NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import { query } from "@/lib/db"

export async function POST(request: NextRequest) {
  try {
    const { email, newPassword, adminSecret } = await request.json()

    // Verificar secret de admin (adicione isso nas variáveis de ambiente)
    if (adminSecret !== process.env.ADMIN_SECRET) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Gerar novo hash
    const saltRounds = 12
    const passwordHash = await bcrypt.hash(newPassword, saltRounds)

    console.log("[v0] Generated hash:", passwordHash)

    // Atualizar no banco
    const result = await query(
      "UPDATE users SET password_hash = $1, updated_at = CURRENT_TIMESTAMP WHERE email = $2 RETURNING id, email",
      [passwordHash, email],
    )

    if (result.rows.length === 0) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      message: "Password updated successfully",
      user: result.rows[0],
    })
  } catch (error) {
    console.error("[v0] Error resetting password:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
