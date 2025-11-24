const express = require("express");
const router = express.Router();
const { Course } = require("../models");

router.get("/", async (req, res) => {
  try {
    const courses = await Course.findAll();
    res.render("courses/list", { courses });
  } catch (error) {
    res.status(500).send("Error loading courses");
  }
});

router.post("/create", async (req, res) => {
  try {
    await Course.create(req.body);
    res.redirect("/courses");
  } catch (error) {
    res.status(500).send("Error creating course");
  }
});

module.exports = router;

