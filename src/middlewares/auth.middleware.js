// JWT package import
import jwt from "jsonwebtoken"

// Authentication middleware
const authMiddleware = (req, res, next) => {
  // Authorization header read kar rahe hain
  const authHeader = req.headers.authorization
  // Token missing ya format galat ho to block
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    const err = new Error("Unauthorized: Token missing")
    err.statusCode = 401
    throw err
  }
  // Header se token extract
  const token = authHeader.split(" ")[1]

  try {
    // Token verify kar rahe hain
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    // User info request mein attach
    req.user = decoded

    // Next middleware / controller
    next()
  } catch (error) {
    // Invalid token case
    const err = new Error("Unauthorized: Invalid token")
    err.statusCode = 401
    throw err
  }
}

// Middleware export
export default authMiddleware
