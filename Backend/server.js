 const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const foodRoute = require("./routes/foodRoutes");
const authRoute = require("./routes/authRoutes");

app.use("/api/food", foodRoute);
app.use("/api/auth", authRoute);

// Default route
app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

// MongoDB connection (FIXED)
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => {
    console.error("❌ MongoDB Error:", err.message);
    process.exit(1);
  });

// Server start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} 🚀`);
});
