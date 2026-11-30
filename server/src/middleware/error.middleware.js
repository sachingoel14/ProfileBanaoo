
export const notFoundHandler = (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
};

export const errorHandler = (err, req, res, next) => {
  console.error("API Error:", err.message);

  let statusCode = err.statusCode || 500;
  let message = err.message || "Something went wrong";

  if (err.code === "LIMIT_FILE_SIZE") {
    statusCode = 413;
    message = "Resume exceeds the 5 MB upload limit.";
  }

  if (err.code === "LIMIT_FILE_COUNT") {
    statusCode = 400;
    message = "Only one resume can be uploaded at a time.";
  }

  if (err.code === "LIMIT_UNEXPECTED_FILE") {
    statusCode = 400;
    message = "Unexpected file field. Use the field name 'resume'.";
  }

  if (statusCode >= 500) {
    message = "Internal server error";
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
};
