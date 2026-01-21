// Hotel repository import
import * as hotelRepo from "../repositories/hotel.repo.js"

// Create hotel service
export const createHotel = async (data) => {
  // Basic validation
  if (!data.name || !data.address) {
    const err = new Error("Name and address are required")
    err.statusCode = 400
    throw err
  }

  // Hotel create repository call
  return hotelRepo.createHotel(data.name, data.address)
}

// Get all hotels service
export const listHotels = async () => {
  // Saare hotels fetch
  return hotelRepo.getAllHotels()
}

// Update hotel service
export const updateHotel = async (id, data) => {
  const { name, address } = data
  if (!name || !address) {
    const err = new Error("Name and address are required")
    err.statusCode = 400
    throw err
  }
  return hotelRepo.updateHotel(id, name, address)
}

// Delete hotel service
export const deleteHotel = async (id) => {
  return hotelRepo.deleteHotel(id)
}
