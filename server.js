const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");
require("dotenv").config();

const profileRoutes = require("./src/routes/profileRoutes");
const errorHandler = require("./src/middleware/errorHandler");

const app = express();

const PORT = process.env.PORT || 5000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "*";

app.use(helmet());
app.use(cors({ origin: CLIENT_ORIGIN }));
app.use(express.json());
app.use(morgan("dev"));

app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: {
      success: false,
      message: "Too many requests. Please try again later."
    }
  })
);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "GitHub Profile Analyzer API is running",
    endpoints: {
      health: "GET /api/health",
      analyzeProfile: "POST /api/profiles/analyze/:username",
      allProfiles: "GET /api/profiles",
      singleProfile: "GET /api/profiles/:username",
      deleteProfile: "DELETE /api/profiles/:username"
    }
  });
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    status: "healthy",
    timestamp: new Date().toISOString()
  });
});

app.use("/api/profiles", profileRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
