import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"
import { verifyPassword, createToken, setAuthCookie } from "@/lib/auth"

export async function POST(request: NextRequest) {
  try {
    console.log("[v0] Login attempt started")

    const { email, password } = await request.json()
    console.log("[v0] Login attempt for email:", email)

    // Validate input
    if (!email || !password) {
      console.log("[v0] Missing email or password")
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 })
    }

    if (!process.env.DATABASE_URL) {
      console.error("[v0] DATABASE_URL not configured")
      return NextResponse.json({ error: "Database not configured" }, { status: 500 })
    }
    console.log("[v0] DATABASE_URL is configured")

    // Find user by email
    console.log("[v0] Querying database for user...")
    const users = await query<{ id: number; email: string; password_hash: string; name: string; role: string }>(
      "SELECT id, email, password_hash, name, role FROM users WHERE email = $1",
      [email],
    )
    console.log("[v0] Query result:", users.length > 0 ? "User found" : "User not found")

    if (users.length === 0) {
      console.log("[v0] Invalid credentials - user not found")
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    const user = users[0]
    console.log("[v0] User found:", user.email)

    // Verify password
    console.log("[v0] Verifying password...")
    const isValid = await verifyPassword(password, user.password_hash)
    console.log("[v0] Password verification result:", isValid)

    if (!isValid) {
      console.log("[v0] Invalid credentials - wrong password")
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    // Create JWT token
    console.log("[v0] Creating JWT token...")
    const token = await createToken({
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    })
    console.log("[v0] JWT token created")

    // Set cookie
    console.log("[v0] Setting auth cookie...")
    await setAuthCookie(token)
    console.log("[v0] Login successful")

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    })
  } catch (error) {
    console.error("[v0] Login error:", error)
    console.error("[v0] Error details:", error instanceof Error ? error.message : "Unknown error")
    console.error("[v0] Error stack:", error instanceof Error ? error.stack : "No stack trace")
    return NextResponse.json(
      {
        error: "Internal server error",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
