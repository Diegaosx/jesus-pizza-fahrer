import { neon } from "@neondatabase/serverless"

// Create a singleton SQL client
let sql: ReturnType<typeof neon> | null = null

export function getSQL() {
  if (!sql) {
    if (!process.env.DATABASE_URL) {
      throw new Error("DATABASE_URL environment variable is not set")
    }
    sql = neon(process.env.DATABASE_URL)
  }
  return sql
}

// Helper function to execute queries
export async function query<T = any>(text: string, params?: any[]): Promise<T[]> {
  const sql = getSQL()
  const result = await sql(text, params || [])
  return result as T[]
}

// Helper function to execute a single query and return one result
export async function queryOne<T = any>(text: string, params?: any[]): Promise<T | null> {
  const rows = await query<T>(text, params)
  return rows.length > 0 ? rows[0] : null
}
