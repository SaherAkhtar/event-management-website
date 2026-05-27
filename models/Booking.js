const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  date: { type: String, required: true },
  eventType: { type: String, required: true },
  decor: { type: String, required: true },
  food: { type: String, required: true },
  budget: { type: Number, required: true },
  details: { type: String }
});

module.exports = mongoose.model("Booking", bookingSchema);
