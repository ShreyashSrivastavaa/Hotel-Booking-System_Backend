// Booking service import
import * as bookingService from "../services/booking.service.js"

// Create new booking (logged-in user)
export const createBooking = async (req, res, next) => {
  try {
    // Booking create kar rahe hain with userId from token
    const booking = await bookingService.createBooking(
      req.body,
      req.user.id
    )

    // Booking created
    res.status(201).json(booking)
  } catch (err) {
    // Error forward to global handler
    next(err)
  }
}

// Cancel booking by id
export const cancelBooking = async (req, res, next) => {
  try {
    const booking = await bookingService.cancelBooking(
      req.params.id,
      req.user //user info pass karo
    )

    res.json(booking)
  } catch (err) {
    next(err)
  }
}


// Get all bookings (Admin/Staff)
export const getBookings = async (req, res, next) => {
  try {
    // Saari bookings fetch kar rahe hain
    const bookings = await bookingService.listBookings()
    res.json(bookings)
  } catch (err) {
    next(err)
  }
}

// Get bookings of logged-in user
export const getMyBookings = async (req, res, next) => {
  try {
    // Sirf current user ki bookings
    const bookings = await bookingService.getMyBookings(req.user.id)
    res.json(bookings)
  } catch (err) {
    next(err)
  }
}

// Update booking status (Admin)
export const updateBookingStatus = async (req, res, next) => {
  try {
    const { status } = req.body
    const booking = await bookingService.updateBookingStatus(
      req.params.id,
      status
    )
    res.json(booking)
  } catch (err) {
    next(err)
  }
}
