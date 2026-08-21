const express = require("express");
const cors = require("cors");

const bookRoutes = require("./routes/bookRoutes");
const memberRoutes = require("./routes/memberRoutes");
const borrowingRoutes = require("./routes/borrowingRoutes");

const app = express();


// Middleware
app.use(cors());

app.use(express.json());


// Routes
app.use(
  "/api/books",
  bookRoutes
);

app.use(
  "/api/members",
  memberRoutes
);

app.use(
  "/api/borrowings",
  borrowingRoutes
);


// Home route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message:
      "Library Management API is running"
  });
});


// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message:
      `Route not found: ${req.originalUrl}`
  });
});


// Error handler
app.use(
  (err, req, res, next) => {

    console.error(err);

    res.status(500).json({
      success: false,
      message:
        "Internal server error"
    });
  }
);


module.exports = app;