// DB connection import
import pool from "../db/pool.js"

/**
 * Create booking inside an existing transaction
 * Handles conflict detection safely using row-level locks
 */
export const createBookingTx = async (
  client,
  roomId,
  userId,
  checkIn,
  checkOut,
  guests
) => {
  //  Lock conflicting bookings (CRITICAL for concurrency safety)
  const conflict = await client.query(
    `
    SELECT 1
    FROM bookings
    WHERE room_id = $1
      AND status = 'CONFIRMED'
      AND $2 < check_out
      AND $3 > check_in
    FOR UPDATE
    `,
    [roomId, checkIn, checkOut]
  )

  //  If conflict exists → reject booking
  if (conflict.rowCount > 0) {
    const err = new Error("Room already booked for this time range")
    err.statusCode = 409
    throw err
  }

  //  Insert confirmed booking
  const result = await client.query(
    `
    INSERT INTO bookings (
      room_id,
      user_id,
      check_in,
      check_out,
      guests,
      status
    )
    VALUES ($1, $2, $3, $4, $5, 'CONFIRMED')
    RETURNING *
    `,
    [roomId, userId, checkIn, checkOut, guests]
  )

  return result.rows[0]
}

/**
 * Cancel booking (soft delete)
 * Only confirmed bookings can be cancelled
 */
export const cancelBooking = async (bookingId) => {
  const result = await pool.query(
    `
    UPDATE bookings
    SET status = 'CANCELLED'
    WHERE id = $1
      AND status = 'CONFIRMED'
    RETURNING *
    `,
    [bookingId]
  )

  return result.rows[0]
}

/**
 * Fetch a booking by its id
 */
export const getBookingById = async (bookingId) => {
  const result = await pool.query(
    `
    SELECT *
    FROM bookings
    WHERE id = $1
    `,
    [bookingId]
  )

  return result.rows[0]
}

/**
 * Fetch all bookings (Admin / Staff)
 */
export const getAllBookings = async () => {
  const result = await pool.query(
    `
    SELECT *
    FROM bookings
    ORDER BY id
    `
  )

  return result.rows
}

/**
 * Fetch bookings for a specific user
 */
export const getBookingsByUserId = async (userId) => {
  const result = await pool.query(
    `
    SELECT
      b.id,
      b.check_in,
      b.check_out,
      b.status,
      r.room_number,
      r.type AS room_type,
      h.name AS hotel_name
    FROM bookings b
    JOIN rooms r ON b.room_id = r.id
    JOIN hotels h ON r.hotel_id = h.id
    WHERE b.user_id = $1
    ORDER BY b.check_in DESC
    `,
    [userId]
  )

  return result.rows
}

/**
 * Update booking status (Admin)
 */
export const updateBookingStatus = async (bookingId, status) => {
  const result = await pool.query(
    `
    UPDATE bookings
    SET status = $1
    WHERE id = $2
    RETURNING *
    `,
    [status, bookingId]
  )

  return result.rows[0]
}
