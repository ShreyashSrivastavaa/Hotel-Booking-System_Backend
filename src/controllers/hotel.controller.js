// Hotel service import
import * as hotelService from "../services/hotel.service.js"

// Create new hotel
export const createHotel = async (req, res, next) => {
  try {
    // Hotel create logic service layer mein hai
    const hotel = await hotelService.createHotel(req.body)

    // Hotel created
    res.status(201).json(hotel)
  } catch (err) {
    // Error global handler ko forward
    next(err)
  }
}

// Get all hotels
export const getHotels = async (req, res, next) => {
  try {
    // Saare hotels fetch kar rahe hain
    const hotels = await hotelService.listHotels()
    res.json(hotels)
  } catch (err) {
    next(err)
  }
}

// Update hotel
export const updateHotel = async (req, res, next) => {
  try {
    const hotel = await hotelService.updateHotel(req.params.id, req.body)
    if (!hotel) {
      const err = new Error("Hotel not found")
      err.statusCode = 404
      throw err
    }
    res.json(hotel)
  } catch (err) {
    next(err)
  }
}

// Delete hotel
export const deleteHotel = async (req, res, next) => {
  try {
    const hotel = await hotelService.deleteHotel(req.params.id)
    if (!hotel) {
      const err = new Error("Hotel not found")
      err.statusCode = 404
      throw err
    }
    res.json({ message: "Hotel deleted successfully" })
  } catch (err) {
    next(err)
  }
}
