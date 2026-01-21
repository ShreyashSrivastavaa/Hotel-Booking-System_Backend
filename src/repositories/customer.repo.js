// DB connection import
import pool from "../db/pool.js"

// New customer create function
export const createCustomer = async (name, email) => {
  // Customers table mein data insert
  const result = await pool.query(
    `
    INSERT INTO customers (name, email)
    VALUES ($1, $2)
    RETURNING *
    `,
    [name, email]
  )

  // Created customer return
  return result.rows[0]
}

// Get all customers
export const getAllCustomers = async () => {
  const result = await pool.query(
    `SELECT * FROM customers ORDER BY id`
  )
  return result.rows
}

// Get bookings of a specific customer
export const getCustomerBookings = async (customerId) => {
  const result = await pool.query(
    `
    SELECT *
    FROM bookings
    WHERE customer_id = $1
    ORDER BY check_in DESC
    `,
    [customerId]
  )

  return result.rows
}
