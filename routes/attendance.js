// ===== FILE: routes/attendance.js (COMPLETE) =====
const express = require("express");
const router = express.Router();
const attendanceQueries = require("../db/queries/attendances");
const courseQueries = require("../db/queries/courses");
const studentQueries = require("../db/queries/students");

router.get("/", async (req, res) => {
  try {
    const courses = await courseQueries.findAll();
    res.render("attendance/list", { courses });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error loading attendance");
  }
});

router.get("/course/:courseId", async (req, res) => {
  try {
    const course = await courseQueries.findById(req.params.courseId);
    const students = await studentQueries.findAll();
    const attendances = await attendanceQueries.findByCourse(
      req.params.courseId
    );

    const today = new Date().toISOString().split("T")[0];

    res.render("attendance/course", { course, students, attendances, today });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error loading course attendance");
  }
});

router.get("/student/:studentId", async (req, res) => {
  try {
    const student = await studentQueries.findById(req.params.studentId);
    const attendances = await attendanceQueries.findByStudent(
      req.params.studentId
    );

    const stats = {};
    attendances.forEach((att) => {
      if (!stats[att.courseId]) {
        stats[att.courseId] = {
          courseCode: att.courseCode,
          courseName: att.courseName,
          present: 0,
          absent: 0,
          late: 0,
          total: 0,
        };
      }
      stats[att.courseId][att.status]++;
      stats[att.courseId].total++;
    });

    const attendanceStats = Object.values(stats).map((s) => ({
      ...s,
      percentage: s.total > 0 ? ((s.present / s.total) * 100).toFixed(0) : 0,
    }));

    res.render("attendance/student", { student, attendanceStats });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error loading student attendance");
  }
});

router.post("/mark", async (req, res) => {
  try {
    await attendanceQueries.create(req.body);
    res.redirect(`/attendance/course/${req.body.courseId}`);
  } catch (error) {
    console.error(error);
    res.status(500).send("Error marking attendance");
  }
});

router.post("/delete/:id", async (req, res) => {
  try {
    const attendance = await attendanceQueries.findById(req.params.id);
    await attendanceQueries.delete(req.params.id);
    res.redirect(`/attendance/course/${attendance.courseId}`);
  } catch (error) {
    console.error(error);
    res.status(500).send("Error deleting attendance");
  }
});

module.exports = router;
