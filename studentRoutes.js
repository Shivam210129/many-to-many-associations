const express = require("express");
const router = express.Router();
const studentController = require("../controllers/studentController");

router.post("/", studentController.createStudent);

router.get("/", studentController.getStudents);

router.post(
  "/:studentId/courses/:courseId",
  studentController.enrollCourse
);

module.exports = router;