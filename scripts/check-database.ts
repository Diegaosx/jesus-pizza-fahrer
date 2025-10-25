import { query } from "../lib/db"

async function checkDatabase() {
  try {
    console.log("🔍 Checking database connection...")

    // Test connection
    const result = await query("SELECT NOW()")
    console.log("✅ Database connected successfully!")
    console.log("📅 Server time:", result[0].now)

    // Check if users table exists
    console.log("\n🔍 Checking if users table exists...")
    const tables = await query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' AND table_name = 'users'
    `)

    if (tables.length === 0) {
      console.log("❌ Users table does not exist!")
      console.log("💡 Run the SQL scripts in the /scripts folder to create the database schema")
      return
    }

    console.log("✅ Users table exists!")

    // Check if admin user exists
    console.log("\n🔍 Checking for admin user...")
    const users = await query("SELECT id, email, name, role FROM users WHERE email = 'admin@jesuspizzafahrer.ch'")

    if (users.length === 0) {
      console.log("❌ Admin user does not exist!")
      console.log("💡 Run the seed script (002_seed_initial_data.sql) to create the admin user")
      console.log("📧 Default credentials: admin@jesuspizzafahrer.ch / admin123")
      return
    }

    console.log("✅ Admin user exists!")
    console.log("👤 User details:", users[0])

    console.log("\n✨ Database is ready to use!")
  } catch (error) {
    console.error("❌ Database check failed:", error)
    if (error instanceof Error) {
      console.error("Error message:", error.message)
    }
  } finally {
    process.exit(0)
  }
}

checkDatabase()
