// Express import
import express from "express"

// Auth controller import
import * as authController from "../controllers/auth.controller.js"

// Router instance
const router = express.Router()

// User registration route
router.post("/register", authController.register)

// User login route
router.post("/login", authController.login)

// Router export
export default router
