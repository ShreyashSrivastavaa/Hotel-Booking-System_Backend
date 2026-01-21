// Customer service import
import * as customerService from "../services/customer.service.js"

// Create new customer
export const createCustomer = async (req, res, next) => {
  try {
    // Customer create logic service mein hai
    const customer = await customerService.createCustomer(req.body)
    
    // Customer created
    res.status(201).json(customer)
  } catch (err) {
    // Error global handler ko forward
    next(err)
  }
}

// Get all customers
export const getCustomers = async (req, res, next) => {
  try {
    // Saare customers fetch kar rahe hain
    const customers = await customerService.listCustomers()
    res.json(customers)
  } catch (err) {
    next(err)
  }
}

// Get bookings of a specific customer
export const getCustomerBookings = async (req, res, next) => {
  try {
    // CustomerId ke basis par bookings la rahe hain
    const bookings = await customerService.getCustomerBookings(
      req.params.id
    )
    res.json(bookings)
  } catch (err) {
    next(err)
  }
}
