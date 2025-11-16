const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema({
  name: { type: String, required: true },
  village: { type: String, required: true },
  email: { type: String },
  mla: { type: String, required: true },
  project: { type: String, required: true },
  message: { type: String, required: true },
  imageUrl: { type: String }, // store image URL
  date: { type: Date, default: Date.now }
});

const Feedback = mongoose.model("Feedback", feedbackSchema);

module.exports = Feedback;
