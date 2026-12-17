const express = require("express");
const {
  getTasks,
  createTask,
  updateTaskStatus,
  deleteTask,
} = require("../controllers/taskController");
const validateObjectId = require("../middleware/validateObjectId");

const router = express.Router();

router.get("/", getTasks);
router.post("/", createTask);
router.put("/:id", validateObjectId, updateTaskStatus);
router.delete("/:id", validateObjectId, deleteTask);

module.exports = router;
