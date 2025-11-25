const database = require("../../config/database");

const gradeQueries = {
  // Get all grades with student and course info
  findAll: async () => {
    return await database.all(
      `SELECT 
        g.id, g.grade,
        s.id as studentId, s.name as studentName, s.idNumber,
        c.id as courseId, c.courseCode, c.name as courseName
       FROM Grades g
       INNER JOIN Students s ON g.studentId = s.id
       INNER JOIN Courses c ON g.courseId = c.id
       ORDER BY s.name, c.courseCode`
    );
  },

  // Get grade by ID
  findById: async (id) => {
    return await database.get(
      `SELECT 
        g.id, g.grade, g.studentId, g.courseId,
        s.name as studentName, s.idNumber,
        c.courseCode, c.name as courseName
       FROM Grades g
       INNER JOIN Students s ON g.studentId = s.id
       INNER JOIN Courses c ON g.courseId = c.id
       WHERE g.id = ?`,
      [id]
    );
  },

  // Create new grade
  create: async (data) => {
    const { studentId, courseId, grade } = data;
    return await database.run(
      "INSERT INTO Grades (studentId, courseId, grade) VALUES (?, ?, ?)",
      [studentId, courseId, grade]
    );
  },

  // Get grades by student
  findByStudent: async (studentId) => {
    return await database.all(
      `SELECT 
        g.id, g.grade,
        c.id as courseId, c.courseCode, c.name as courseName, c.instructor
       FROM Grades g
       INNER JOIN Courses c ON g.courseId = c.id
       WHERE g.studentId = ?`,
      [studentId]
    );
  },

  // Get grades by course
  findByCourse: async (courseId) => {
    return await database.all(
      `SELECT 
        g.id, g.grade,
        s.id as studentId, s.name as studentName, s.idNumber
       FROM Grades g
       INNER JOIN Students s ON g.studentId = s.id
       WHERE g.courseId = ?`,
      [courseId]
    );
  },

  // Update grade
  update: async (id, grade) => {
    return await database.run("UPDATE Grades SET grade = ? WHERE id = ?", [
      grade,
      id,
    ]);
  },

  // Delete grade
  delete: async (id) => {
    return await database.run("DELETE FROM Grades WHERE id = ?", [id]);
  },
};

module.exports = gradeQueries;
