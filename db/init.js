// ===== FILE: db/init.js =====
const database = require("../config/database");

const createTables = async () => {
  try {
    // DO NOT connect here!

    await database.run(`
      CREATE TABLE IF NOT EXISTS Students (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        idNumber VARCHAR(50) UNIQUE NOT NULL,
        major VARCHAR(100) NOT NULL,
        year INT NOT NULL,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    await database.run(`
      CREATE TABLE IF NOT EXISTS Courses (
        id INT AUTO_INCREMENT PRIMARY KEY,
        courseCode VARCHAR(50) UNIQUE NOT NULL,
        name VARCHAR(255) NOT NULL,
        instructor VARCHAR(255) NOT NULL,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    await database.run(`
      CREATE TABLE IF NOT EXISTS Grades (
        id INT AUTO_INCREMENT PRIMARY KEY,
        studentId INT NOT NULL,
        courseId INT NOT NULL,
        grade VARCHAR(10) NOT NULL,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (studentId) REFERENCES Students(id) ON DELETE CASCADE,
        FOREIGN KEY (courseId) REFERENCES Courses(id) ON DELETE CASCADE
      )
    `);

    await database.run(`
      CREATE TABLE IF NOT EXISTS Attendances (
        id INT AUTO_INCREMENT PRIMARY KEY,
        studentId INT NOT NULL,
        courseId INT NOT NULL,
        date DATE NOT NULL,
        status ENUM('present', 'absent', 'late') NOT NULL,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (studentId) REFERENCES Students(id) ON DELETE CASCADE,
        FOREIGN KEY (courseId) REFERENCES Courses(id) ON DELETE CASCADE
      )
    `);

    console.log("✅ Tables created successfully");
  } catch (error) {
    console.error("❌ Error creating tables:", error);
    throw error;
  }
};

// Run if executed directly
if (require.main === module) {
  createTables();
}

module.exports = createTables;
