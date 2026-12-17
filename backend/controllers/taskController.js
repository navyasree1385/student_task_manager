const Task = require("../models/Task");

async function getTasks(req, res) {
  const tasks = await Task.find()
    .populate("student", "studentId name email department")
    .sort({ createdAt: -1 });

  res.json(tasks);
}

async function createTask(req, res) {
  const { title, description, priority, dueDate, student } = req.body;

  if (!title || !title.trim()) {
    const error = new Error("Task title is required");
    error.statusCode = 400;
    throw error;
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
}

async function updateTaskStatus(req, res) {
  const updatedTask = await Task.findByIdAndUpdate(
    req.params.id,
    { completed: req.body.completed },
    { returnDocument: "after", runValidators: true }
  );

  if (!updatedTask) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.json(updatedTask);
}

async function deleteTask(req, res) {
  const deletedTask = await Task.findByIdAndDelete(req.params.id);

  if (!deletedTask) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.json({ message: "Task deleted successfully" });
}

module.exports = {
  getTasks,
  createTask,
  updateTaskStatus,
  deleteTask,
};
