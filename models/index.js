const { Sequelize } = require("sequelize");
const config = require("../config/database");

const sequelize = new Sequelize(config.development);

const Student = require("./Student")(sequelize);
const Course = require("./Course")(sequelize);
const Grade = require("./Grade")(sequelize);
const Attendance = require("./Attendance")(sequelize);

// Define relationships
Student.hasMany(Grade, { foreignKey: "studentId" });
Grade.belongsTo(Student, { foreignKey: "studentId" });

Course.hasMany(Grade, { foreignKey: "courseId" });
Grade.belongsTo(Course, { foreignKey: "courseId" });

Student.hasMany(Attendance, { foreignKey: "studentId" });
Attendance.belongsTo(Student, { foreignKey: "studentId" });

Course.hasMany(Attendance, { foreignKey: "courseId" });
Attendance.belongsTo(Course, { foreignKey: "courseId" });

module.exports = {
  sequelize,
  Student,
  Course,
  Grade,
  Attendance,
};
