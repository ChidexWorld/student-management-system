// ===== FILE: routes/courses.js (COMPLETE) =====
const express = require("express");
const router = express.Router();
const courseQueries = require("../db/queries/courses");

router.get("/", async (req, res) => {
  try {
    const search = req.query.search || "";
    let courses;

    if (search) {
      courses = await courseQueries.search(search);
    } else {
      courses = await courseQueries.findAll();
    }

    res.render("courses/list", { courses, search });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error loading courses");
  }
});

router.get("/:id", async (req, res) => {
  try {
    const course = await courseQueries.findById(req.params.id);
    const studentsData = await courseQueries.findWithStudents(req.params.id);

    // Transform data
    const students = studentsData
      .filter((s) => s.studentId)
      .map((s) => ({
        studentId: s.studentId,
        studentName: s.studentName,
        idNumber: s.idNumber,
        grade: s.grade || "Not Graded",
      }));

    res.render("courses/detail", { course, students });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error loading course details");
  }
});

router.post("/create", async (req, res) => {
  try {
    await courseQueries.create(req.body);
    res.redirect("/courses");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error creating course");
  }
});

router.post("/delete/:id", async (req, res) => {
  try {
    await courseQueries.delete(req.params.id);
    res.redirect("/courses");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error deleting course");
  }
});

module.exports = router;
