// pg package import
import pkg from "pg"

// dotenv import
import dotenv from "dotenv"

// .env file load
dotenv.config()

// Pool extract
const { Pool } = pkg

// PostgreSQL connection pool
const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
})

// Pool export for DB queries
export default pool
