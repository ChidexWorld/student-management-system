// ===== FILE: db/queries/students.js (ADD SEARCH) =====
const database = require("../../config/database");

const studentQueries = {
  findAll: async () => {
    return await database.all("SELECT * FROM Students ORDER BY name");
  },

  findById: async (id) => {
    return await database.get("SELECT * FROM Students WHERE id = ?", [id]);
  },

  findByIdNumber: async (idNumber) => {
    return await database.get("SELECT * FROM Students WHERE idNumber = ?", [
      idNumber,
    ]);
  },

  search: async (term) => {
    return await database.all(
      "SELECT * FROM Students WHERE name LIKE ? OR idNumber LIKE ? OR major LIKE ? ORDER BY name",
      [`%${term}%`, `%${term}%`, `%${term}%`]
    );
  },

  create: async (data) => {
    const { name, idNumber, major, year } = data;
    return await database.run(
      "INSERT INTO Students (name, idNumber, major, year) VALUES (?, ?, ?, ?)",
      [name, idNumber, major, year]
    );
  },

  findWithGrades: async (id) => {
    return await database.all(
      `SELECT 
        s.id, s.name, s.idNumber, s.major, s.year,
        g.id as gradeId, g.grade,
        c.id as courseId, c.courseCode, c.name as courseName, c.instructor
       FROM Students s
       LEFT JOIN Grades g ON s.id = g.studentId
       LEFT JOIN Courses c ON g.courseId = c.id
       WHERE s.id = ?`,
      [id]
    );
  },

  update: async (id, data) => {
    const { name, idNumber, major, year } = data;
    return await database.run(
      "UPDATE Students SET name = ?, idNumber = ?, major = ?, year = ? WHERE id = ?",
      [name, idNumber, major, year, id]
    );
  },

  delete: async (id) => {
    return await database.run("DELETE FROM Students WHERE id = ?", [id]);
  },
};

module.exports = studentQueries;
