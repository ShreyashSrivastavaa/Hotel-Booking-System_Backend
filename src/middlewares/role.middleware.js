// Role-based access middleware
const roleMiddleware = (...allowedRoles) => {
  return (req, res, next) => {
    // Agar user info hi nahi hai to access deny
    if (!req.user || !req.user.role) {
      const err = new Error("No Access")
      err.statusCode = 403
      throw err
    }
    // Agar user ka role allowed roles mein nahi hai
    if (!allowedRoles.includes(req.user.role)) {
      const err = new Error("Forbidden: insufficient permissions")
      err.statusCode = 403
      throw err
    }
    // Role valid hai to next controller
    next()
  }
}
// Middleware export
export default roleMiddleware
