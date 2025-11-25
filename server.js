// ===== FILE: server.js (COMPLETE) =====
const express = require("express");
const { engine } = require("express-handlebars");
const path = require("path");
const database = require("./config/database");

const app = express();
const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || "development";

// Handlebars configuration with helpers
app.engine(
  "hbs",
  engine({
    extname: ".hbs",
    defaultLayout: "main",
    helpers: {
      eq: (a, b) => a === b,
      inc: (value) => parseInt(value) + 1,
    },
  })
);
app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "views"));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));

// Routes
app.use("/", require("./routes/home"));
app.use("/students", require("./routes/students"));
app.use("/courses", require("./routes/courses"));
app.use("/grades", require("./routes/grades"));
app.use("/attendance", require("./routes/attendance"));
app.use("/reports", require("./routes/reports"));

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Something went wrong!");
});

// Start server
database
  .connect()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
      console.log(`📊 Environment: ${NODE_ENV}`);
      console.log(`💾 Database: MySQL with Raw SQL`);
    });
  })
  .catch((err) => {
    console.error("❌ Unable to connect to database:", err);
    process.exit(1);
  });
