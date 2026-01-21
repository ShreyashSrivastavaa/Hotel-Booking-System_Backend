import * as roomTypeRepo from "../repositories/roomType.repo.js"

export const createRoomType = async (data) => {
  const { name, defaultCapacity } = data

  if (!name || !defaultCapacity) {
    const err = new Error("Room type name and capacity required")
    err.statusCode = 400
    throw err
  }

  if (defaultCapacity < 1) {
    const err = new Error("Invalid capacity")
    err.statusCode = 400
    throw err
  }

  return roomTypeRepo.createRoomType(name, defaultCapacity)
}

export const listRoomTypes = async () => {
  return roomTypeRepo.getAllRoomTypes()
}
