const database = require("../../config/database");

const attendanceQueries = {
  // Get all attendances
  findAll: async () => {
    return await database.all(
      `SELECT 
        a.id, a.date, a.status,
        s.id as studentId, s.name as studentName,
        c.id as courseId, c.courseCode
       FROM Attendances a
       INNER JOIN Students s ON a.studentId = s.id
       INNER JOIN Courses c ON a.courseId = c.id
       ORDER BY a.date DESC`
    );
  },

  // Get attendance by ID
  findById: async (id) => {
    return await database.get(
      `SELECT 
        a.id, a.date, a.status, a.studentId, a.courseId,
        s.name as studentName,
        c.courseCode, c.name as courseName
       FROM Attendances a
       INNER JOIN Students s ON a.studentId = s.id
       INNER JOIN Courses c ON a.courseId = c.id
       WHERE a.id = ?`,
      [id]
    );
  },

  // Create attendance record
  create: async (data) => {
    const { studentId, courseId, date, status } = data;
    return await database.run(
      "INSERT INTO Attendances (studentId, courseId, date, status) VALUES (?, ?, ?, ?)",
      [studentId, courseId, date, status]
    );
  },

  // Get attendance by course
  findByCourse: async (courseId) => {
    return await database.all(
      `SELECT 
        a.id, a.date, a.status,
        s.id as studentId, s.name as studentName, s.idNumber
       FROM Attendances a
       INNER JOIN Students s ON a.studentId = s.id
       WHERE a.courseId = ?
       ORDER BY a.date DESC`,
      [courseId]
    );
  },

  // Get attendance by student
  findByStudent: async (studentId) => {
    return await database.all(
      `SELECT 
        a.id, a.date, a.status,
        c.id as courseId, c.courseCode, c.name as courseName
       FROM Attendances a
       INNER JOIN Courses c ON a.courseId = c.id
       WHERE a.studentId = ?
       ORDER BY a.date DESC`,
      [studentId]
    );
  },

  // Update attendance
  update: async (id, status) => {
    return await database.run(
      "UPDATE Attendances SET status = ? WHERE id = ?",
      [status, id]
    );
  },

  // Delete attendance
  delete: async (id) => {
    return await database.run("DELETE FROM Attendances WHERE id = ?", [id]);
  },
};

module.exports = attendanceQueries;
