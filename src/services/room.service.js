// Room repository import
import * as roomRepo from "../repositories/room.repo.js"

// Room type repository import
// Room type existence check ke liye
import * as roomTypeRepo from "../repositories/roomType.repo.js"

// DB pool import (hotel existence check)
import pool from "../db/pool.js"

// CREATE ROOM (ADMIN ONLY)
export const createRoom = async (data) => {
  const { hotelId, roomNumber, roomTypeId, capacity, price } = data

  // 1. Required fields validation
  if (!hotelId || !roomNumber || !roomTypeId || !capacity || !price) {
    const err = new Error("All room fields are required")
    err.statusCode = 400
    throw err
  }

  // 2. Capacity validation
  // Ek room me kam se kam 1 guest allowed hona chahiye
  if (capacity < 1) {
    const err = new Error("Invalid room capacity")
    err.statusCode = 400
    throw err
  }

  // 3. Hotel existence check
  const hotelCheck = await pool.query(
    "SELECT id FROM hotels WHERE id = $1",
    [hotelId]
  )

  if (hotelCheck.rowCount === 0) {
    const err = new Error("Hotel does not exist")
    err.statusCode = 404
    throw err
  }

  // 4. Room type existence check
  // Admin ne jo roomTypeId bheja hai wo valid hona chahiye
  const roomType = await roomTypeRepo.getRoomTypeById(roomTypeId)
  if (!roomType) {
    const err = new Error("Room type does not exist")
    err.statusCode = 404
    throw err
  }

  // 5. Room creation
  // DB-level unique constraint (hotel_id + room_number) already enforced
  try {
    return await roomRepo.createRoom(
      hotelId,
      roomNumber,
      roomTypeId,
      capacity,
      price
    )
  } catch (err) {
    // PostgreSQL unique constraint violation
    if (err.code === "23505") {
      const error = new Error(
        "Room number already exists in this hotel"
      )
      error.statusCode = 409
      throw error
    }
    throw err
  }
}

// LIST ROOMS BY HOTEL
export const listRoomsByHotel = async (hotelId) => {
  if (!hotelId) {
    const err = new Error("Hotel ID is required")
    err.statusCode = 400
    throw err
  }

  return roomRepo.getRoomsByHotel(hotelId)
}

// UPDATE ROOM (ADMIN ONLY)
export const updateRoom = async (id, data) => {
  const { roomNumber, roomTypeId, capacity, price } = data

  // 1. Required fields
  if (!roomNumber || !roomTypeId || !capacity || !price) {
    const err = new Error("All room fields are required")
    err.statusCode = 400
    throw err
  }

  // 2. Capacity check
  if (capacity < 1) {
    const err = new Error("Invalid room capacity")
    err.statusCode = 400
    throw err
  }

  // 3. Room type check
  const roomType = await roomTypeRepo.getRoomTypeById(roomTypeId)
  if (!roomType) {
    const err = new Error("Room type does not exist")
    err.statusCode = 404
    throw err
  }

  try {
    return await roomRepo.updateRoom(
      id,
      roomNumber,
      roomTypeId,
      capacity,
      price
    )
  } catch (err) {
    if (err.code === "23505") {
      const error = new Error(
        "Room number already exists in this hotel"
      )
      error.statusCode = 409
      throw error
    }
    throw err
  }
}

// DELETE ROOM (ADMIN ONLY)
export const deleteRoom = async (id) => {
  return roomRepo.deleteRoom(id)
}
