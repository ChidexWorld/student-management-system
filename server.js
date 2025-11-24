const express = require("express");
const { engine } = require("express-handlebars");
const path = require("path");
const { sequelize } = require("./models");

const app = express();
const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || "development";

// Handlebars configuration
app.engine(
  "hbs",
  engine({
    extname: ".hbs",
    defaultLayout: "main",
  })
);
app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "views"));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));

// Routes
app.get("/", (req, res) => {
  res.render("home", {
    appName: process.env.APP_NAME || "Student Management System",
  });
});

app.use("/students", require("./routes/students"));
app.use("/courses", require("./routes/courses"));
app.use("/grades", require("./routes/grades"));
app.use("/reports", require("./routes/reports"));

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Something went wrong!");
});

// Start server
sequelize
  .sync()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
      console.log(`📊 Environment: ${NODE_ENV}`);
      console.log(`💾 Database: ${process.env.DB_DIALECT || "sqlite"}`);
    });
  })
  .catch((err) => {
    console.error("❌ Unable to connect to database:", err);
  });
