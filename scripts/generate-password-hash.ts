import bcrypt from "bcryptjs"

async function generateHash(password: string) {
  const saltRounds = 12
  const hash = await bcrypt.hash(password, saltRounds)

  console.log("\n=== Password Hash Generator ===\n")
  console.log("Password:", password)
  console.log("Hash:", hash)
  console.log("\nSQL para atualizar no banco:")
  console.log(`UPDATE users SET password_hash = '${hash}' WHERE email = 'admin@jesuspizzafahrer.ch';\n`)
}

// Gerar hash para a senha "New2025"
generateHash("New2025")
