// ===== FILE: routes/students.js (COMPLETE) =====
const express = require("express");
const router = express.Router();
const studentQueries = require("../db/queries/students");

router.get("/", async (req, res) => {
  try {
    const search = req.query.search || "";
    let students;

    if (search) {
      students = await studentQueries.search(search);
    } else {
      students = await studentQueries.findAll();
    }

    res.render("students/list", { students, search });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error loading students");
  }
});

router.get("/:id", async (req, res) => {
  try {
    const studentData = await studentQueries.findWithGrades(req.params.id);

    if (!studentData || studentData.length === 0) {
      return res.status(404).send("Student not found");
    }

    const student = {
      id: studentData[0].id,
      name: studentData[0].name,
      idNumber: studentData[0].idNumber,
      major: studentData[0].major,
      year: studentData[0].year,
      Grades: studentData
        .filter((row) => row.gradeId)
        .map((row) => ({
          id: row.gradeId,
          grade: row.grade,
          Course: {
            courseCode: row.courseCode,
            name: row.courseName,
            instructor: row.instructor,
          },
        })),
    };

    res.render("students/detail", { student });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error loading student details");
  }
});

router.post("/create", async (req, res) => {
  try {
    await studentQueries.create(req.body);
    res.redirect("/students");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error creating student");
  }
});

router.post("/delete/:id", async (req, res) => {
  try {
    await studentQueries.delete(req.params.id);
    res.redirect("/students");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error deleting student");
  }
});

module.exports = router;
