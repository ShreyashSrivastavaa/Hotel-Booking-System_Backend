// DB connection import
import pool from "../db/pool.js"

// New hotel create function
export const createHotel = async (name, address) => {
  // Hotels table mein data insert
  const result = await pool.query(
    `
    INSERT INTO hotels (name, address)
    VALUES ($1, $2)
    RETURNING *
    `,
    [name, address]
  )

  // Created hotel return
  return result.rows[0]
}

// Get all hotels
export const getAllHotels = async () => {
  const result = await pool.query(
    `SELECT * FROM hotels ORDER BY id DESC`
  )

  return result.rows
}

// Update hotel
export const updateHotel = async (id, name, address) => {
  const result = await pool.query(
    `
    UPDATE hotels
    SET name = $1, address = $2
    WHERE id = $3
    RETURNING *
    `,
    [name, address, id]
  )
  return result.rows[0]
}

// Delete hotel
export const deleteHotel = async (id) => {
  const result = await pool.query(
    `
    DELETE FROM hotels
    WHERE id = $1
    RETURNING *
    `,
    [id]
  )
  return result.rows[0]
}
