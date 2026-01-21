import express from "express"
import * as roomTypeController from "../controllers/roomType.controller.js"
import authMiddleware from "../middlewares/auth.middleware.js"
import roleMiddleware from "../middlewares/role.middleware.js"

const router = express.Router()

// ADMIN only — create room type
router.post(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN"),
  roomTypeController.createRoomType
)

// Public — list room types
router.get(
  "/",
  roomTypeController.getRoomTypes
)

export default router
