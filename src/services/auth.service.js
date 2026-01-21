// Password hashing ke liye bcrypt
import bcrypt from "bcryptjs"

// JWT token generate karne ke liye
import jwt from "jsonwebtoken"

// Auth repository import
import * as authRepo from "../repositories/auth.repo.js"

// Allowed roles (SECURITY)
const ALLOWED_ROLES = ["ADMIN", "USER"]

// User registration service
export const register = async (data) => {
  const { name, email, password, role } = data

  //  Basic validation
  if (!name || !email || !password) {
    const err = new Error("All fields are required")
    err.statusCode = 400
    throw err
  }

  //  Check if user already exists
  const existingUser = await authRepo.findUserByEmail(email)
  if (existingUser) {
    const err = new Error("Email already registered")
    err.statusCode = 409
    throw err
  }

  //  Password hashing
  const hashedPassword = await bcrypt.hash(password, 10)

  //  Role validation
  // - Agar allowed hai → use karo
  // - Warna default USER
  const userRole = ALLOWED_ROLES.includes(role)
    ? role
    : "USER"

  //  Create user with role
  return authRepo.createUser(
    name,
    email,
    hashedPassword,
    userRole
  )
}

// User login service
export const login = async (data) => {
  const { email, password } = data

  // Input validation
  if (!email || !password) {
    const err = new Error("Email and password required")
    err.statusCode = 400
    throw err
  }

  // Fetch user by email
  const user = await authRepo.findUserByEmail(email)
  if (!user) {
    const err = new Error("Invalid credentials")
    err.statusCode = 401
    throw err
  }

  // Password match check
  const isMatch = await bcrypt.compare(password, user.password)
  if (!isMatch) {
    const err = new Error("Invalid credentials")
    err.statusCode = 401
    throw err
  }

  // JWT token generate
  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  )

  return { token }
}
