const sequelize = require("../config/database");
const Student = require("./Student");
const Course = require("./Course");

// Junction Table: StudentCourses
Student.belongsToMany(Course, {
  through: "StudentCourses",
});

Course.belongsToMany(Student, {
  through: "StudentCourses",
});

module.exports = {
  sequelize,
  Student,
  Course,
};