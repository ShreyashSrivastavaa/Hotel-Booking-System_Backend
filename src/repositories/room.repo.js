import pool from "../db/pool.js"

// =====================================================
// CREATE ROOM
// =====================================================
export const createRoom = async (
  hotelId,
  roomNumber,
  roomTypeId,
  capacity,
  price
) => {
  const result = await pool.query(
    `
    INSERT INTO rooms (
      hotel_id,
      room_number,
      room_type_id,
      capacity,
      price
    )
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *
    `,
    [hotelId, roomNumber, roomTypeId, capacity, price]
  )

  return result.rows[0]
}

// =====================================================
// GET ROOMS BY HOTEL
// =====================================================
export const getRoomsByHotel = async (hotelId) => {
  const result = await pool.query(
    `
    SELECT
      r.id,
      r.room_number,
      rt.name AS room_type,
      r.capacity,
      r.price
    FROM rooms r
    JOIN room_types rt ON r.room_type_id = rt.id
    WHERE r.hotel_id = $1
    ORDER BY r.room_number
    `,
    [hotelId]
  )

  return result.rows
}

// =====================================================
// UPDATE ROOM
// =====================================================
export const updateRoom = async (
  id,
  roomNumber,
  roomTypeId,
  capacity,
  price
) => {
  const result = await pool.query(
    `
    UPDATE rooms
    SET
      room_number = $1,
      room_type_id = $2,
      capacity = $3,
      price = $4
    WHERE id = $5
    RETURNING *
    `,
    [roomNumber, roomTypeId, capacity, price, id]
  )
  return result.rows[0]
}

// =====================================================
// DELETE ROOM
// =====================================================
export const deleteRoom = async (id) => {
  const result = await pool.query(
    `
    DELETE FROM rooms
    WHERE id = $1
    RETURNING *
    `,
    [id]
  )
  return result.rows[0]
}
