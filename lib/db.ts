import { Pool } from "pg"

// Create a singleton connection pool
let pool: Pool | null = null

export function getPool() {
  if (!pool) {
    if (!process.env.DATABASE_URL) {
      console.error("[v0] DATABASE_URL environment variable is not set")
      throw new Error("DATABASE_URL environment variable is not set")
    }
    console.log("[v0] Creating database connection pool...")
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : false,
    })
    console.log("[v0] Database connection pool created")
  }
  return pool
}

// Helper function to execute queries
export async function query<T = any>(text: string, params?: any[]): Promise<T[]> {
  try {
    console.log("[v0] Executing query:", text.substring(0, 50) + "...")
    const pool = getPool()
    const result = await pool.query(text, params || [])
    console.log("[v0] Query executed successfully, rows:", result.rows.length)
    return result.rows as T[]
  } catch (error) {
    console.error("[v0] Database query error:", error)
    console.error("[v0] Query was:", text)
    console.error("[v0] Params were:", params)
    throw error
  }
}

// Helper function to execute a single query and return one result
export async function queryOne<T = any>(text: string, params?: any[]): Promise<T | null> {
  const rows = await query<T>(text, params)
  return rows.length > 0 ? rows[0] : null
}
