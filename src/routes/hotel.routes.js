// Express import
import express from "express"

// Hotel controller import
import * as hotelController from "../controllers/hotel.controller.js"

// Auth & role middlewares
import authMiddleware from "../middlewares/auth.middleware.js"
import roleMiddleware from "../middlewares/role.middleware.js"

// Router instance
const router = express.Router()

// Hotel create route (Admin only)
router.post(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN"),
  hotelController.createHotel
)

// Get all hotels (public)
router.get("/", hotelController.getHotels)

// Update hotel (Admin only)
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  hotelController.updateHotel
)

// Delete hotel (Admin only)
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  hotelController.deleteHotel
)

// Router export
export default router
