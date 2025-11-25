// ===== FILE: db/queries/courses.js (ADD SEARCH) =====
const database = require("../../config/database");

const courseQueries = {
  findAll: async () => {
    return await database.all("SELECT * FROM Courses ORDER BY courseCode");
  },

  findById: async (id) => {
    return await database.get("SELECT * FROM Courses WHERE id = ?", [id]);
  },

  findByCode: async (courseCode) => {
    return await database.get("SELECT * FROM Courses WHERE courseCode = ?", [
      courseCode,
    ]);
  },

  search: async (term) => {
    return await database.all(
      "SELECT * FROM Courses WHERE courseCode LIKE ? OR name LIKE ? OR instructor LIKE ? ORDER BY courseCode",
      [`%${term}%`, `%${term}%`, `%${term}%`]
    );
  },

  create: async (data) => {
    const { courseCode, name, instructor } = data;
    return await database.run(
      "INSERT INTO Courses (courseCode, name, instructor) VALUES (?, ?, ?)",
      [courseCode, name, instructor]
    );
  },

  findWithStudents: async (id) => {
    return await database.all(
      `SELECT 
        c.id as courseId, c.courseCode, c.name as courseName, c.instructor,
        s.id as studentId, s.name as studentName, s.idNumber,
        g.grade
       FROM Courses c
       LEFT JOIN Grades g ON c.id = g.courseId
       LEFT JOIN Students s ON g.studentId = s.id
       WHERE c.id = ?`,
      [id]
    );
  },

  update: async (id, data) => {
    const { courseCode, name, instructor } = data;
    return await database.run(
      "UPDATE Courses SET courseCode = ?, name = ?, instructor = ? WHERE id = ?",
      [courseCode, name, instructor, id]
    );
  },

  delete: async (id) => {
    return await database.run("DELETE FROM Courses WHERE id = ?", [id]);
  },
};

module.exports = courseQueries;
