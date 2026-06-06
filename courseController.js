const { Course, Student } = require("../models");

exports.createCourse = async (req, res) => {
  try {
    const course = await Course.create({
      title: req.body.title,
    });

    res.status(201).json(course);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getCourses = async (req, res) => {
  try {
    const courses = await Course.findAll({
      include: Student,
    });

    res.json(courses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};