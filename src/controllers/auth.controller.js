// Auth service import
import * as authService from "../services/auth.service.js"

// User registration controller
export const register = async (req, res, next) => {
  try {
    // Service ko user data pass kar rahe hain
    const user = await authService.register(req.body)
    
    // User created successfully
    res.status(201).json(user)
  } catch (err) {
    // Error ko global error middleware ko bhej rahe hain
    next(err)
  }
}

// User login controller
export const login = async (req, res, next) => {
  try {
    // Login logic service layer mein hai
    const result = await authService.login(req.body)
    
    // JWT token response
    res.json(result)
  } catch (err) {
    // Error handling
    next(err)
  }
}
