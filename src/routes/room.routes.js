// Express import
import express from "express"

// Room controller import
import * as roomController from "../controllers/room.controller.js"

// Auth & role middlewares
import authMiddleware from "../middlewares/auth.middleware.js"
import roleMiddleware from "../middlewares/role.middleware.js"

// Router instance
const router = express.Router()

// Room create route (Admin only)
router.post(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN"),
  roomController.createRoom
)

// Hotel-wise rooms fetch
router.get("/", roomController.getRoomsByHotel)

// Update room (Admin only)
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  roomController.updateRoom
)

// Delete room (Admin only)
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  roomController.deleteRoom
)

// Router export
export default router
