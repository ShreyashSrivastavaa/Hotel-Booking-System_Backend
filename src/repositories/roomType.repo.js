import pool from "../db/pool.js"

// =====================================================
// CREATE ROOM TYPE
// =====================================================
export const createRoomType = async (name, defaultCapacity) => {
  const result = await pool.query(
    `
    INSERT INTO room_types (name, default_capacity)
    VALUES ($1, $2)
    RETURNING *
    `,
    [name, defaultCapacity]
  )

  return result.rows[0]
}

// =====================================================
// GET ROOM TYPE BY ID
// =====================================================
export const getRoomTypeById = async (id) => {
  const result = await pool.query(
    `
    SELECT *
    FROM room_types
    WHERE id = $1
    `,
    [id]
  )

  return result.rows[0]
}

// =====================================================
// GET ALL ROOM TYPES
// =====================================================
export const getAllRoomTypes = async () => {
  const result = await pool.query(
    `
    SELECT *
    FROM room_types
    ORDER BY id
    `
  )

  return result.rows
}
