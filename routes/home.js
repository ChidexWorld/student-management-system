// ===== FILE: routes/home.js (COMPLETE) =====
const express = require("express");
const router = express.Router();
const database = require("../config/database");

router.get("/", async (req, res) => {
  try {
    // Get total students
    const studentCount = await database.get(
      "SELECT COUNT(*) as count FROM Students"
    );

    // Get total courses
    const courseCount = await database.get(
      "SELECT COUNT(*) as count FROM Courses"
    );

    // Calculate average GPA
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

    const allGrades = await database.all("SELECT grade FROM Grades");
    let avgGPA = "N/A";
    if (allGrades.length > 0) {
      const totalPoints = allGrades.reduce(
        (sum, g) => sum + (gradePoints[g.grade] || 0),
        0
      );
      avgGPA = (totalPoints / allGrades.length).toFixed(2);
    }

    // Calculate today's attendance
    const today = new Date().toISOString().split("T")[0];
    const todayAttendance = await database.all(
      "SELECT status FROM Attendances WHERE date = ?",
      [today]
    );

    let attendancePercent = "0%";
    if (todayAttendance.length > 0) {
      const presentCount = todayAttendance.filter(
        (a) => a.status === "present"
      ).length;
      attendancePercent =
        ((presentCount / todayAttendance.length) * 100).toFixed(0) + "%";
    }

    res.render("home", {
      stats: {
        totalStudents: studentCount?.count || 0,
        totalCourses: courseCount?.count || 0,
        avgGPA: avgGPA,
        todayAttendance: attendancePercent,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error loading dashboard");
  }
});

module.exports = router;
