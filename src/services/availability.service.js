// Availability repository import
import * as availabilityRepo from "../repositories/availability.repo.js"

export const getAvailability = async (hotelId, start, end) => {
  // Required params validation
  if (!hotelId || !start || !end) {
    const err = new Error("hotelId, start and end are required")
    err.statusCode = 400
    throw err
  }

  //  Date parsing
  const startDate = new Date(start)
  const endDate = new Date(end)

  if (isNaN(startDate) || isNaN(endDate)) {
    const err = new Error("Invalid date format")
    err.statusCode = 400
    throw err
  }

  //  Date order validation
  if (startDate >= endDate) {
    const err = new Error("Start date must be before end date")
    err.statusCode = 400
    throw err
  }

  //  Past date validation
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  if (startDate < today) {
    const err = new Error("Start date cannot be in the past")
    err.statusCode = 400
    throw err
  }

  //  Max booking duration validation (business rule)
  const diffDays = (endDate - startDate) / (1000 * 60 * 60 * 24)

  if (diffDays > 30) {
    const err = new Error("Booking duration cannot exceed 30 days")
    err.statusCode = 400
    throw err
  }

  //  Hotel existence check
  const hotelExists = await availabilityRepo.hotelExists(hotelId)

  if (!hotelExists) {
    const err = new Error("Hotel not found")
    err.statusCode = 404
    throw err
  }

  //  Fetch availability from repository
  const availability = await availabilityRepo.getAvailableRooms(
    hotelId,
    start,
    end
  )

  //  Graceful empty availability response
  if (!availability || availability.length === 0) {
    return {
      hotelId,
      start,
      end,
      available: false,
      rooms: []
    }
  }

  //  Success response
  return {
    hotelId,
    start,
    end,
    available: true,
    rooms: availability
  }
}
