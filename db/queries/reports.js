// ===== FILE: db/queries/reports.js (UPDATED) =====
const database = require("../../config/database");

const reportQueries = {
  calculateAllGPA: async () => {
    const gradePoints = {
      A: 4.0,
      "A-": 3.7,
      "B+": 3.3,
      B: 3.0,
      "B-": 2.7,
      "C+": 2.3,
      C: 2.0,
      "C-": 1.7,
      "D+": 1.3,
      D: 1.0,
      F: 0.0,
    };

    const students = await database.all("SELECT * FROM Students");
    const gpaData = [];

    for (const student of students) {
      const grades = await database.all(
        "SELECT grade FROM Grades WHERE studentId = ?",
        [student.id]
      );

      if (grades.length === 0) {
        gpaData.push({
          ...student,
          gpa: "N/A",
          courseCount: 0,
        });
      } else {
        const totalPoints = grades.reduce(
          (sum, g) => sum + (gradePoints[g.grade] || 0),
          0
        );
        const gpa = (totalPoints / grades.length).toFixed(2);

        gpaData.push({
          ...student,
          gpa,
          courseCount: grades.length,
        });
      }
    }

    return gpaData;
  },

  getAttendanceStats: async (courseId) => {
    const attendances = await database.all(
      `SELECT 
        s.id as studentId, s.name as studentName, s.idNumber,
        a.status
       FROM Attendances a
       INNER JOIN Students s ON a.studentId = s.id
       WHERE a.courseId = ?`,
      [courseId]
    );

    const stats = {};

    attendances.forEach((att) => {
      if (!stats[att.studentId]) {
        stats[att.studentId] = {
          student: {
            id: att.studentId,
            name: att.studentName,
            idNumber: att.idNumber,
          },
          present: 0,
          absent: 0,
          late: 0,
          total: 0,
        };
      }
      stats[att.studentId][att.status]++;
      stats[att.studentId].total++;
    });

    return Object.values(stats).map((s) => ({
      ...s,
      percentage:
        s.total > 0 ? ((s.present / s.total) * 100).toFixed(1) : "0.0",
    }));
  },

  getEnrollmentByMajor: async () => {
    const result = await database.all(
      `SELECT 
        major,
        COUNT(*) as count,
        ROUND((COUNT(*) * 100.0) / (SELECT COUNT(*) FROM Students), 2) as percentage
       FROM Students
       GROUP BY major
       ORDER BY count DESC`
    );
    return result;
  },
};

module.exports = reportQueries;