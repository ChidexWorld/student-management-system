require("dotenv").config();

module.exports = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || "development",
  appName: process.env.APP_NAME || "Student Management System",
  sessionSecret: process.env.SESSION_SECRET || "default-secret-change-me",
  logLevel: process.env.LOG_LEVEL || "info",

  isDevelopment() {
    return this.nodeEnv === "development";
  },

  isProduction() {
    return this.nodeEnv === "production";
  },
};
