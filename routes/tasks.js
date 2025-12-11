const express = require("express");
const router = express.Router();
const Task = require("../models/Task");

// CREATE TASK
router.post("/", async (req, res) => {
  try {
    const { deviceId, title, description, priority, status, dueDate } = req.body;

    if (!deviceId) return res.status(400).json({ msg: "deviceId missing" });

    const task = new Task({
      deviceId,
      title,
      description,
      priority,
      status,
      dueDate,
    });

    await task.save();
    res.json(task);
  } catch (err) {
    console.log(err);
    res.status(500).send("Server Error");
  }
});

// GET TASKS BY DEVICE ID
router.get("/", async (req, res) => {
  try {
    const { deviceId } = req.query;

    if (!deviceId) return res.status(400).json({ msg: "deviceId required" });

    const tasks = await Task.find({ deviceId }).sort({ createdAt: -1 });

    res.json(tasks);
  } catch (err) {
    console.log(err);
    res.status(500).send("Server Error");
  }
});

// UPDATE TASK
router.put("/:id", async (req, res) => {
  try {
    const updated = await Task.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    console.log(err);
    res.status(500).send("Server Error");
  }
});

// DELETE TASK
router.delete("/:id", async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ msg: "Task deleted" });
  } catch (err) {
    console.log(err);
    res.status(500).send("Server Error");
  }
});

module.exports = router;
