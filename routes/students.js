const express = require("express");
const router = express.Router();
const { Student, Grade, Course } = require("../models");

router.get("/", async (req, res) => {
  try {
    const students = await Student.findAll();
    res.render("students/list", { students });
  } catch (error) {
    res.status(500).send("Error loading students");
  }
});

router.get("/:id", async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id, {
      include: [{ model: Grade, include: [Course] }],
    });
    res.render("students/detail", { student });
  } catch (error) {
    res.status(500).send("Error loading student details");
  }
});

router.post("/create", async (req, res) => {
  try {
    await Student.create(req.body);
    res.redirect("/students");
  } catch (error) {
    res.status(500).send("Error creating student");
  }
});

module.exports = router;
 