export function notFound(req, res) {
  res.status(404).json({ message: `Not found: ${req.method} ${req.originalUrl}` });
}

export function errorHandler(err, req, res, next) {
  console.error("Error:", err);

  // Mongoose duplicate key (unique email)
  if (err?.code === 11000) {
    return res.status(409).json({ message: "Duplicate key", details: err.keyValue });
  }

  // Mongoose cast error (invalid ObjectId)
  if (err?.name === "CastError") {
    return res.status(400).json({ message: "Invalid ID format" });
  }

  res.status(500).json({ message: "Internal server error" });
}
