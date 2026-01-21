// Express app import
import app from "./app.js"

// Server port set (env ya default)
const PORT = process.env.PORT || 5000

// Server start kar rahe hain
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
