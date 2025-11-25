const mysql = require("mysql2/promise");

class Database {
  constructor() {
    this.pool = null;
  }

  async connect() {
    this.pool = mysql.createPool({
      host: process.env.DB_HOST,
      port: process.env.DB_PORT || 3306,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    });
    console.log("Connected to MySQL database");
  }

  async run(sql, params = []) {
    const [result] = await this.pool.execute(sql, params);
    return { id: result.insertId, changes: result.affectedRows };
  }

  async get(sql, params = []) {
    const [rows] = await this.pool.execute(sql, params);
    return rows[0];
  }

  async all(sql, params = []) {
    const [rows] = await this.pool.execute(sql, params);
    return rows;
  }

  async close() {
    if (this.pool) {
      await this.pool.end();
    }
  }
}

const database = new Database();
module.exports = database;
