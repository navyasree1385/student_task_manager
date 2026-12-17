const express = require("express");
const {
  getStudents,
  createStudent,
  deleteStudent,
} = require("../controllers/studentController");
const validateObjectId = require("../middleware/validateObjectId");

const router = express.Router();

router.get("/", getStudents);
router.post("/", createStudent);
router.delete("/:id", validateObjectId, deleteStudent);

module.exports = router;
