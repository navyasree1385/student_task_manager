
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const Task = require("./models/Task");
const Student = require("./models/Student");

const app = express();

app.use(cors());
app.use(express.json());

// ================= TASK APIs =================

// Get all tasks with student details
app.get("/api/tasks", async (req, res) => {
  try {
    const tasks = await Task.find()
      .populate("student", "studentId name email department")
      .sort({ createdAt: -1 });

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


app.post("/api/tasks", async (req, res) => {
  try {
    const {
      title,
      description,
      priority,
      dueDate,
      student,
    } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        message: "Task title is required",
      });
    }

    const newTask = new Task({
      title,
      description,
      priority,
      dueDate: dueDate || null,
      student: student || null,
    });

    const savedTask = await newTask.save();

    const populatedTask = await savedTask.populate(
      "student",
      "studentId name email department"
    );

    res.status(201).json(populatedTask);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});


// Update task status
app.put("/api/tasks/:id", async (req, res) => {
  try {
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      { completed: req.body.completed },
      { returnDocument: "after", runValidators: true }
    );

    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json(updatedTask);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete a task
app.delete("/api/tasks/:id", async (req, res) => {
  try {
    const deletedTask = await Task.findByIdAndDelete(req.params.id);

    if (!deletedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({ message: "Task deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// ================= STUDENT APIs =================

// Get all students
app.get("/api/students", async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add a new student
app.post("/api/students", async (req, res) => {
  try {
    const { studentId, name, email, department, year } = req.body;

    if (!studentId || !name || !email || !department || !year) {
      return res.status(400).json({
        message: "Please fill in all student details",
      });
    }

    const student = new Student({
      studentId,
      name,
      email,
      department,
      year,
    });

    const savedStudent = await student.save();

    res.status(201).json(savedStudent);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        message: "Student ID or email already exists",
      });
    }

    res.status(400).json({ message: error.message });
  }
});

// Delete a student

app.delete("/api/students/:id", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    // Unassign this student's tasks before deleting
    await Task.updateMany(
      { student: student._id },
      { $set: { student: null } }
    );

    await Student.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Student deleted successfully. Assigned tasks are now unassigned.",
    });
  } catch (error) {
    console.error("Error deleting student:", error);

    res.status(500).json({
      message: "Unable to delete student",
    });
  }
});


// ================= HOME ROUTE =================

app.get("/", (req, res) => {
  res.send("Student Task Manager Backend is running!");
});

// ================= DATABASE CONNECTION =================

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully!");

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
  });
