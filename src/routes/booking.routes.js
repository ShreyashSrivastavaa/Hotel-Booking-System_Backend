// Express import
import express from "express"

// Booking controller import
import * as bookingController from "../controllers/booking.controller.js"

// Auth & role middlewares
import authMiddleware from "../middlewares/auth.middleware.js"
import roleMiddleware from "../middlewares/role.middleware.js"

// Router instance
const router = express.Router()

// Logged-in user ki bookings
router.get(
  "/my",
  authMiddleware,
  bookingController.getMyBookings
)

// All bookings (Admin/Staff only)
router.get(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN"),
  bookingController.getBookings
)

// Create booking (logged-in user)
router.post(
  "/",
  authMiddleware,
  bookingController.createBooking
)

// Cancel booking by id
router.delete(
  "/:id",
  authMiddleware,
  bookingController.cancelBooking
)

// Update booking status (Admin only)
router.patch(
  "/:id/status",
  authMiddleware,
  roleMiddleware("ADMIN"),
  bookingController.updateBookingStatus
)

// Router export
export default router
