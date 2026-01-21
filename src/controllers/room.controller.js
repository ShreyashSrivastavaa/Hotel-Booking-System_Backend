// Room service import
import * as roomService from "../services/room.service.js"

// Create new room
export const createRoom = async (req, res, next) => {
  try {
    // Room create logic service layer mein hai
    const room = await roomService.createRoom(req.body)

    // Room created
    res.status(201).json(room)
  } catch (err) {
    // Error global handler ko forward
    next(err)
  }
}

// Get rooms of a specific hotel
export const getRoomsByHotel = async (req, res, next) => {
  try {
    const { hotelId } = req.query   // ✅ QUERY PARAM

    if (!hotelId) {
      return res.status(400).json({
        message: "Hotel ID is required"
      })
    }

    const rooms = await roomService.listRoomsByHotel(hotelId)
    res.json(rooms)
  } catch (err) {
    next(err)
  }
}

// Update room
export const updateRoom = async (req, res, next) => {
  try {
    const room = await roomService.updateRoom(req.params.id, req.body)
    if (!room) {
      const err = new Error("Room not found")
      err.statusCode = 404
      throw err
    }
    res.json(room)
  } catch (err) {
    next(err)
  }
}

// Delete room
export const deleteRoom = async (req, res, next) => {
  try {
    const room = await roomService.deleteRoom(req.params.id)
    if (!room) {
      const err = new Error("Room not found")
      err.statusCode = 404
      throw err
    }
    res.json({ message: "Room deleted successfully" })
  } catch (err) {
    next(err)
  }
}
