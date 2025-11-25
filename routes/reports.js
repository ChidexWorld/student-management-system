const express = require("express");
const router = express.Router();
const reportQueries = require("../db/queries/reports");
const courseQueries = require("../db/queries/courses");

// GPA Report Route
router.get("/gpa", async (req, res) => {
  try {
    const gpaData = await reportQueries.calculateAllGPA();
    res.render("reports/gpa", { gpaData });
  } catch (error) {
    console.error("Error in /reports/gpa:", error);
    res.status(500).send("Error calculating GPAs: " + error.message);
  }
});

// Attendance Report by Course
router.get("/attendance/:courseId", async (req, res) => {
  try {
    const course = await courseQueries.findById(req.params.courseId);
    if (!course) {
      return res.status(404).send("Course not found");
    }
    const attendanceData = await reportQueries.getAttendanceStats(
      req.params.courseId
    );
    res.render("reports/attendance", { course, attendanceData });
  } catch (error) {
    console.error("Error in /reports/attendance:", error);
    res.status(500).send("Error loading attendance report: " + error.message);
  }
});

// Enrollment Report
router.get("/enrollment", async (req, res) => {
  try {
    const enrollmentData = await reportQueries.getEnrollmentByMajor();
    res.render("reports/enrollment", { enrollmentData });
  } catch (error) {
    console.error("Error in /reports/enrollment:", error);
    res.status(500).send("Error loading enrollment report: " + error.message);
  }
});

module.exports = router;
