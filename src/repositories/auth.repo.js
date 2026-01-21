// DB connection import
import pool from "../db/pool.js"

/*
  Create new user (with role)
*/
export const createUser = async (name, email, hashedPassword, role) => {
  /*
    IMPORTANT:
    - role ko explicitly insert kar rahe hain
    - warna DB default CUSTOMER laga deta hai
  */

  const result = await pool.query(
    `
    INSERT INTO users (name, email, password, role)
    VALUES ($1, $2, $3, $4)
    RETURNING id, name, email, role
    `,
    [name, email, hashedPassword, role]
  )

  // Newly created user return
  return result.rows[0]
}


  // Find user by email (login)

export const findUserByEmail = async (email) => {
  const result = await pool.query(
    `SELECT * FROM users WHERE email = $1`,
    [email]
  )

  return result.rows[0]
}
