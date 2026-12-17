function errorHandler(error, req, res, next) {
  let statusCode = error.statusCode || error.status || 500;
  let message = error.message || "Internal server error";

  if (error.code === 11000) {
    statusCode = 400;
    message = "Student ID or email already exists";
  } else if (error.name === "ValidationError" || error.name === "CastError") {
    statusCode = 400;
  }

  if (statusCode >= 500) {
    console.error(error);
    if (!error.statusCode && !error.status) {
      message = "Internal server error";
    }
  }

  res.status(statusCode).json({ message });
}

module.exports = errorHandler;
