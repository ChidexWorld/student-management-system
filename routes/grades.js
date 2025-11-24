const express = require("express");
const router = express.Router();
const { Grade, Student, Course } = require("../models");

router.get("/", async (req, res) => {
  try {
    const grades = await Grade.findAll({
      include: [Student, Course],
    });
    res.render("grades/list", { grades });
  } catch (error) {
    res.status(500).send("Error loading grades");
  }
});

router.post("/create", async (req, res) => {
  try {
    await Grade.create(req.body);
    res.redirect("/grades");
  } catch (error) {
    res.status(500).send("Error creating grade");
  }
});

module.exports = router;
