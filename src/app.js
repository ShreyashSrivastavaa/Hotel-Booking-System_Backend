// Express import
import express from "express"
// Global error handler
import errorMiddleware from "./middlewares/error.middleware.js"
// Route imports (feature-wise)
import hotelRoutes from "./routes/hotel.routes.js"
import roomRoutes from "./routes/room.routes.js"
import bookingRoutes from "./routes/booking.routes.js"
import availabilityRoutes from "./routes/availability.routes.js"
import customerRoutes from "./routes/customer.routes.js"
import authRoutes from "./routes/auth.routes.js"
import roomTypeRoutes from "./routes/roomType.routes.js"


// Express app init
const app = express()
// JSON body parser
app.use(express.json())

app.use("/room-types", roomTypeRoutes)

// Auth routes
app.use("/auth", authRoutes)
// Hotel routes
app.use("/hotels", hotelRoutes)
// Room routes
app.use("/rooms", roomRoutes)
// Booking routes
app.use("/bookings", bookingRoutes)
// Availability routes
app.use("/availability", availabilityRoutes)
// Customer routes
app.use("/customers", customerRoutes)
// Global error middleware (last)
app.use(errorMiddleware)
// Export app
export default app