// Availability service import
import * as availabilityService from "../services/availability.service.js"

// Get available rooms controller
export const getAvailability = async (req, res, next) => {
  try {
    const hotelId = req.params.hotelId || req.query.hotelId
    const start = req.query.start || req.query.checkIn
    const end = req.query.end || req.query.checkOut

    // HotelId aur date range service ko pass kar rahe hain
    const rooms = await availabilityService.getAvailability(
      hotelId,
      start,
      end
    )

    // Available rooms response
    res.json(rooms)
  } catch (err) {
    // Error ko global handler ko forward
    next(err)
  }
}
