// Customer repository import
import * as customerRepo from "../repositories/customer.repo.js"

// Create customer service
export const createCustomer = async (data) => {
  const { name, email } = data

  // Basic validation
  if (!name || !email) {
    const err = new Error("Name and email are required")
    err.statusCode = 400
    throw err
  }

  // Customer create
  return customerRepo.createCustomer(name, email)
}

// Get all customers
export const listCustomers = async () => {
  return customerRepo.getAllCustomers()
}

// Get bookings of a customer
export const getCustomerBookings = async (customerId) => {
  // CustomerId validation
  if (!customerId) {
    const err = new Error("Customer ID required")
    err.statusCode = 400
    throw err
  }

  // Customer-wise bookings
  return customerRepo.getCustomerBookings(customerId)
}
