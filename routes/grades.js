const express = require("express");
const router = express.Router();
const gradeQueries = require("../db/queries/grades");
const studentQueries = require("../db/queries/students");
const courseQueries = require("../db/queries/courses");

router.get("/", async (req, res) => {
  try {
    const grades = await gradeQueries.findAll();
    const students = await studentQueries.findAll();
    const courses = await courseQueries.findAll();

    const gradesData = grades.map((g) => ({
      id: g.id,
      grade: g.grade,
      Student: {
        name: g.studentName,
        idNumber: g.idNumber,
      },
      Course: {
        courseCode: g.courseCode,
        name: g.courseName,
      },
    }));

    res.render("grades/list", { grades: gradesData, students, courses });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error loading grades");
  }
});

router.post("/create", async (req, res) => {
  try {
    await gradeQueries.create(req.body);
    res.redirect("/grades");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error creating grade");
  }
});

router.post("/delete/:id", async (req, res) => {
  try {
    await gradeQueries.delete(req.params.id);
    res.redirect("/grades");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error deleting grade");
  }
});

module.exports = router;
