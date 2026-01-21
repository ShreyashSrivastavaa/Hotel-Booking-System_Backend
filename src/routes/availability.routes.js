// Express import
import express from "express"

// Availability controller import
import * as controller from "../controllers/availability.controller.js"

// Router instance
const router = express.Router()

// Hotel-wise availability route (query param support)
router.get("/", controller.getAvailability)

// Hotel-wise availability route (path param support)
router.get("/:hotelId", controller.getAvailability)

// Router export
export default router
