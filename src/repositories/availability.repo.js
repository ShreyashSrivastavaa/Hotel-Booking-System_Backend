// DB connection import
import pool from "../db/pool.js"

//  Check if hotel exists
export const hotelExists = async (hotelId) => {
  const result = await pool.query(
    `
    SELECT 1
    FROM hotels
    WHERE id = $1
    LIMIT 1
    `,
    [hotelId]
  )

  return result.rows.length > 0
}

// Get available rooms for given dates
export const getAvailableRooms = async (hotelId, start, end) => {
  const result = await pool.query(
    `
    SELECT r.*
    FROM rooms r
    WHERE r.hotel_id = $1
      AND NOT EXISTS (
        SELECT 1
        FROM bookings b
        WHERE b.room_id = r.id
          AND b.status = 'CONFIRMED'
          AND $2 < b.check_out
          AND $3 > b.check_in
      )
    `,
    [hotelId, start, end]
  )

  return result.rows
}
