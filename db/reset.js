const database = require("../config/database");

const resetDatabase = async () => {
  try {
    await database.connect();

    // Drop all tables
    await database.run("DROP TABLE IF EXISTS Attendances");
    await database.run("DROP TABLE IF EXISTS Grades");
    await database.run("DROP TABLE IF EXISTS Courses");
    await database.run("DROP TABLE IF EXISTS Students");

    console.log("🗑️  Tables dropped");

    // Recreate tables (no extra connection)
    const createTables = require("./init");
    await createTables();

    // Seed data
    const seedDatabase = require("./seed");
    await seedDatabase();

    console.log("🎉 Database reset complete!");
    await database.close();
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }
};

resetDatabase(); 