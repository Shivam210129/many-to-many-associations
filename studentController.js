const { Student, Course } = require("../models");

exports.createStudent = async (req, res) => {
  try {
    const student = await Student.create({
      name: req.body.name,
    });

    res.status(201).json(student);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getStudents = async (req, res) => {
  try {
    const students = await Student.findAll({
      include: Course,
    });

    res.json(students);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.enrollCourse = async (req, res) => {
  try {
    const { studentId, courseId } = req.params;

    const student = await Student.findByPk(studentId);
    const course = await Course.findByPk(courseId);

    if (!student || !course) {
      return res.status(404).json({
        message: "Student or Course not found",
      });
    }

    await student.addCourse(course);

    res.json({
      message: "Course assigned successfully",
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};