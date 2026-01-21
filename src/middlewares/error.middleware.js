// Global error handling middleware
export default (err, req, res, next) => {
  // Error status code set kar rahe hain (default 500)
  res.status(err.statusCode || 500).json({
    // Error message send kar rahe hain
    message: err.message || "Internal Server Error"
  })
}
