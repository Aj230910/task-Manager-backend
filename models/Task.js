const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  deviceId: { type: String, required: true },   // ADD THIS LINE
  title: { type: String, required: true },
  description: { type: String },
  priority: { type: String, default: "Medium" },
  status: { type: String, default: "Pending" },
  dueDate: { type: Date },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Task", taskSchema);
