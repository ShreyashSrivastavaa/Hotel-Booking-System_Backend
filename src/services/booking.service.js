import pool from "../db/pool.js"
import * as bookingRepo from "../repositories/booking.repo.js"

export const createBooking = async (data, userId) => {
  const { roomId, checkIn, checkOut, guests } = data

  //  Basic validation
  if (!roomId || !checkIn || !checkOut || !guests) {
    const err = new Error("All booking fields are required")
    err.statusCode = 400
    throw err
  }

  //  Date validation
  const startDate = new Date(checkIn)
  const endDate = new Date(checkOut)

  if (startDate >= endDate) {
    const err = new Error("Check-in must be before check-out")
    err.statusCode = 400
    throw err
  }

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  if (startDate < today) {
    const err = new Error("Cannot book for past dates")
    err.statusCode = 400
    throw err
  }

  //  Fetch room capacity
  const roomResult = await pool.query(
    `SELECT capacity FROM rooms WHERE id = $1`,
    [roomId]
  )

  if (roomResult.rowCount === 0) {
    const err = new Error("Room not found")
    err.statusCode = 404
    throw err
  }

  const roomCapacity = roomResult.rows[0].capacity

  //  Capacity validation
  if (guests > roomCapacity) {
    const err = new Error("Room capacity exceeded")
    err.statusCode = 400
    throw err
  }

  //  Transaction start (race-condition safe)
  const client = await pool.connect()

  try {
    await client.query("BEGIN")

    const booking = await bookingRepo.createBookingTx(
      client,
      roomId,
      userId,   // ✅ customerId = logged-in user
      checkIn,
      checkOut,
      guests
    )

    await client.query("COMMIT")
    return booking
  } catch (err) {
    await client.query("ROLLBACK")
    throw err
  } finally {
    client.release()
  }
}

// List all bookings
export const listBookings = async () => {
  return bookingRepo.getAllBookings()
}

// Get user bookings
export const getMyBookings = async (userId) => {
  return bookingRepo.getBookingsByUserId(userId)
}

// Cancel booking
export const cancelBooking = async (bookingId, user) => {
  const booking = await bookingRepo.getBookingById(bookingId)
  if (!booking) {
    const err = new Error("Booking not found")
    err.statusCode = 404
    throw err
  }

  // Check ownership
  if (user.role !== "ADMIN" && booking.user_id !== user.id) {
    const err = new Error("Forbidden")
    err.statusCode = 403
    throw err
  }

  return bookingRepo.cancelBooking(bookingId)
}

// Update booking status (Admin)
export const updateBookingStatus = async (bookingId, status) => {
  const validStatuses = ["CONFIRMED", "CANCELLED", "CHECKED_IN", "CHECKED_OUT"]
  if (!validStatuses.includes(status)) {
    const err = new Error("Invalid status")
    err.statusCode = 400
    throw err
  }

  const booking = await bookingRepo.updateBookingStatus(bookingId, status)
  if (!booking) {
    const err = new Error("Booking not found")
    err.statusCode = 404
    throw err
  }
  return booking
}
