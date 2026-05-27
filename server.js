console.log("Starting server...");

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Import model
const Booking = require("./models/Booking");

// ✅ MongoDB Atlas connection string (CORRECT FORMAT)
const mongoURI =
  "mongodb+srv://saherakhtar2004_db_user:ILhUJ0I8tJM06Rq9@cluster0.cqpasxy.mongodb.net/eventDB?retryWrites=true&w=majority";

// ✅ Connect to MongoDB
mongoose
  .connect(mongoURI)
  .then(() => {
    console.log("✅ MongoDB Connected");
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
  });

// ✅ Test route (VERY IMPORTANT for debugging)
app.get("/", (req, res) => {
  res.send("Server is running");
});

// ✅ Book Event API
app.post("/book-event", async (req, res) => {
  try {
    console.log("📥 Booking data received:", req.body);

    const booking = new Booking(req.body);
    await booking.save();

    res.status(201).json({ message: "Booking Successful" });
  } catch (error) {
    console.error("❌ Error saving booking:", error);
    res.status(500).json({
      message: "Error saving booking",
      error: error.message,
    });
  }
});

// ✅ Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
