require("dotenv").config();
const orderRoutes = require("./routes/orderRoutes");
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const helmet = require("helmet");
const connectDB = require("./config/db");
const app = express();
const bookRoutes = require("./routes/bookRoutes");
connectDB();
// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
app.use(helmet());

// Routes
const authRoutes = require("./routes/authRoutes");

app.use("/api", authRoutes);
app.use("/api", orderRoutes);
app.use("/api/books", bookRoutes);
// Test Route
app.get("/", (req, res) => {
  res.send("API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});