import * as roomTypeService from "../services/roomType.service.js"

// ADMIN: Create room type
export const createRoomType = async (req, res, next) => {
  try {
    const roomType = await roomTypeService.createRoomType(req.body)
    res.status(201).json(roomType)
  } catch (err) {
    next(err)
  }
}

// Get room types (public)
export const getRoomTypes = async (req, res, next) => {
  try {
    const types = await roomTypeService.listRoomTypes()
    res.json(types)
  } catch (err) {
    next(err)
  }
}
