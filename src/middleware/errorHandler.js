function errorHandler(err, req, res, next) {
  console.error("ERROR:", err.message);

  const statusCode = err.statusCode || 500;

  return res.status(statusCode).json({
    success: false,
    message: err.message || "Internal server error"
  });
}

module.exports = errorHandler;
