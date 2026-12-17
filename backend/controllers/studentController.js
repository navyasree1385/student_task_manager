const Student = require("../models/Student");
const Task = require("../models/Task");

async function getStudents(req, res) {
  const students = await Student.find().sort({ createdAt: -1 });
  res.status(200).json(students);
}

async function createStudent(req, res) {
  const { studentId, name, email, department, year } = req.body;

  if (!studentId || !name || !email || !department || !year) {
    const error = new Error("Please fill in all student details");
    error.statusCode = 400;
    throw error;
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
}

async function deleteStudent(req, res) {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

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

    const wrappedError = new Error("Unable to delete student");
    wrappedError.statusCode = 500;
    throw wrappedError;
  }
}

module.exports = {
  getStudents,
  createStudent,
  deleteStudent,
};
