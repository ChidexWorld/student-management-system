const express = require("express");
const router = express.Router();
const { Student, Course, Grade, Attendance, sequelize } = require("../models");

const gradePoints = {
  A: 4.0,
  "A-": 3.7,
  "B+": 3.3,
  B: 3.0,
  "B-": 2.7,
  "C+": 2.3,
  C: 2.0,
  "C-": 1.7,
  "D+": 1.3,
  D: 1.0,
  F: 0.0,
};

router.get("/gpa", async (req, res) => {
  try {
    const students = await Student.findAll({
      include: [{ model: Grade, include: [Course] }],
    });

    const gpaData = students.map((student) => {
      const grades = student.Grades;
      if (grades.length === 0) {
        return { student, gpa: "N/A" };
      }

      const totalPoints = grades.reduce(
        (sum, g) => sum + (gradePoints[g.grade] || 0),
        0
      );
      const gpa = (totalPoints / grades.length).toFixed(2);

      return { student, gpa, courseCount: grades.length };
    });

    res.render("reports/gpa", { gpaData });
  } catch (error) {
    res.status(500).send("Error calculating GPAs");
  }
});

router.get("/attendance/:courseId", async (req, res) => {
  try {
    const course = await Course.findByPk(req.params.courseId);
    const attendances = await Attendance.findAll({
      where: { courseId: req.params.courseId },
      include: [Student],
    });

    const stats = {};
    attendances.forEach((att) => {
      const studentId = att.studentId;
      if (!stats[studentId]) {
        stats[studentId] = {
          student: att.Student,
          present: 0,
          absent: 0,
          late: 0,
          total: 0,
        };
      }
      stats[studentId][att.status]++;
      stats[studentId].total++;
    });

    const attendanceData = Object.values(stats).map((s) => ({
      ...s,
      percentage: ((s.present / s.total) * 100).toFixed(1),
    }));

    res.render("reports/attendance", { course, attendanceData });
  } catch (error) {
    res.status(500).send("Error loading attendance report");
  }
});

router.get("/enrollment", async (req, res) => {
  try {
    const enrollmentData = await Student.findAll({
      attributes: [
        "major",
        [sequelize.fn("COUNT", sequelize.col("id")), "count"],
      ],
      group: ["major"],
    });

    res.render("reports/enrollment", { enrollmentData });
  } catch (error) {
    res.status(500).send("Error loading enrollment report");
  }
});

module.exports = router;
