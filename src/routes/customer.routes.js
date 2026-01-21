// Express import
import express from "express"

// Customer controller import
import * as controller from "../controllers/customer.controller.js"

// Router instance
const router = express.Router()

// Create new customer
router.post("/", controller.createCustomer)

// Get all customers
router.get("/", controller.getCustomers)

// Get bookings of a specific customer
router.get("/:id/bookings", controller.getCustomerBookings)

// Router export
export default router
