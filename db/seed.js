const database = require("../config/database");

const seedDatabase = async () => {
  try {
    // Seed Students
    await database.run(
      `INSERT INTO Students (name, idNumber, major, year) VALUES (?, ?, ?, ?)`,
      ["John Doe", "STU001", "Computer Science", 2]
    );
    await database.run(
      `INSERT INTO Students (name, idNumber, major, year) VALUES (?, ?, ?, ?)`,
      ["Jane Smith", "STU002", "Engineering", 3]
    );
    await database.run(
      `INSERT INTO Students (name, idNumber, major, year) VALUES (?, ?, ?, ?)`,
      ["Bob Johnson", "STU003", "Computer Science", 1]
    );

    // Seed Courses
    await database.run(
      `INSERT INTO Courses (courseCode, name, instructor) VALUES (?, ?, ?)`,
      ["CS101", "Introduction to Programming", "Dr. Smith"]
    );
    await database.run(
      `INSERT INTO Courses (courseCode, name, instructor) VALUES (?, ?, ?)`,
      ["CS201", "Data Structures", "Dr. Johnson"]
    );
    await database.run(
      `INSERT INTO Courses (courseCode, name, instructor) VALUES (?, ?, ?)`,
      ["ENG101", "Engineering Fundamentals", "Prof. Williams"]
    );

    // Seed Grades
    await database.run(
      `INSERT INTO Grades (studentId, courseId, grade) VALUES (?, ?, ?)`,
      [1, 1, "A"]
    );
    await database.run(
      `INSERT INTO Grades (studentId, courseId, grade) VALUES (?, ?, ?)`,
      [1, 2, "B+"]
    );
    await database.run(
      `INSERT INTO Grades (studentId, courseId, grade) VALUES (?, ?, ?)`,
      [2, 3, "A-"]
    );

    // Seed Attendances
    await database.run(
      `INSERT INTO Attendances (studentId, courseId, date, status) VALUES (?, ?, ?, ?)`,
      [1, 1, "2024-01-15", "present"]
    );
    await database.run(
      `INSERT INTO Attendances (studentId, courseId, date, status) VALUES (?, ?, ?, ?)`,
      [1, 1, "2024-01-16", "present"]
    );
    await database.run(
      `INSERT INTO Attendances (studentId, courseId, date, status) VALUES (?, ?, ?, ?)`,
      [1, 1, "2024-01-17", "absent"]
    );

    console.log("✅ Database seeded successfully");
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
};

// Run if executed directly
if (require.main === module) {
  seedDatabase();
}

module.exports = seedDatabase;
