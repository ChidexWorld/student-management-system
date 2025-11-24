# Student Database Management System

A clean, well-structured student management system built with Express.js, Handlebars, and Sequelize. This system manages student information, courses, grades, and attendance records with a normalized database design.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Database Schema](#database-schema)
- [Installation](#installation)
- [Usage](#usage)
- [API Routes](#api-routes)
- [Database Normalization](#database-normalization)
- [Reports](#reports)
- [Contributing](#contributing)

## ✨ Features

- **Student Management**: Add, view, and manage student records
- **Course Management**: Create and manage courses with instructors
- **Grade Tracking**: Record and view student grades
- **GPA Calculation**: Automatic grade point average calculation
- **Attendance Tracking**: Track student attendance by course
- **Enrollment Reports**: Generate reports showing student distribution by major
- **Normalized Database**: 3NF compliant schema design for data integrity

## 🛠 Tech Stack

- **Backend**: Node.js (v20.6.0+), Express.js
- **Templating**: Handlebars (express-handlebars)
- **ORM**: Sequelize
- **Database**: SQLite3
- **CSS**: Vanilla CSS (no frameworks)
- **Environment**: Native Node.js `--env-file` flag
- **Dev Tools**: Native Node.js `--watch` flag

## 📁 Project Structure

```
student-management-system/
├── config/
│   ├── database.js              # Database configuration
│   └── environment.js           # Environment variables helper
├── migrations/
│   ├── 20240101000001-create-students.js
│   ├── 20240101000002-create-courses.js
│   ├── 20240101000003-create-grades.js
│   └── 20240101000004-create-attendances.js
├── models/
│   ├── index.js                 # Model initialization and relationships
│   ├── Student.js               # Student model
│   ├── Course.js                # Course model
│   ├── Grade.js                 # Grade model (junction table)
│   └── Attendance.js            # Attendance model
├── routes/
│   ├── students.js              # Student routes
│   ├── courses.js               # Course routes
│   ├── grades.js                # Grade routes
│   └── reports.js               # Report generation routes
├── views/
│   ├── layouts/
│   │   └── main.hbs            # Main layout template
│   ├── students/
│   │   ├── list.hbs            # Student list view
│   │   └── detail.hbs          # Student detail view
│   ├── courses/
│   │   └── list.hbs            # Course list view
│   ├── grades/
│   │   └── list.hbs            # Grade list view
│   ├── reports/
│   │   ├── gpa.hbs             # GPA report view
│   │   ├── attendance.hbs      # Attendance report view
│   │   └── enrollment.hbs      # Enrollment report view
│   └── home.hbs                # Home page
├── public/
│   └── styles.css              # Application styles
├── .env                        # Environment variables (create from .env.example)
├── .env.example                # Environment variables template
├── .gitignore                  # Git ignore file
├── .sequelizerc                # Sequelize CLI configuration
├── package.json                # Dependencies and scripts
├── server.js                   # Application entry point
└── README.md                   # This file
```

## 🗄 Database Schema

### Students Table
| Column    | Type    | Constraints                |
|-----------|---------|----------------------------|
| id        | INTEGER | PRIMARY KEY, AUTO INCREMENT|
| name      | STRING  | NOT NULL                   |
| idNumber  | STRING  | UNIQUE, NOT NULL           |
| major     | STRING  | NOT NULL                   |
| year      | INTEGER | NOT NULL                   |

### Courses Table
| Column      | Type    | Constraints                |
|-------------|---------|----------------------------|
| id          | INTEGER | PRIMARY KEY, AUTO INCREMENT|
| courseCode  | STRING  | UNIQUE, NOT NULL           |
| name        | STRING  | NOT NULL                   |
| instructor  | STRING  | NOT NULL                   |

### Grades Table (Junction Table)
| Column    | Type    | Constraints                |
|-----------|---------|----------------------------|
| id        | INTEGER | PRIMARY KEY, AUTO INCREMENT|
| studentId | INTEGER | FOREIGN KEY, NOT NULL      |
| courseId  | INTEGER | FOREIGN KEY, NOT NULL      |
| grade     | STRING  | NOT NULL                   |

### Attendances Table
| Column    | Type    | Constraints                |
|-----------|---------|----------------------------|
| id        | INTEGER | PRIMARY KEY, AUTO INCREMENT|
| studentId | INTEGER | FOREIGN KEY, NOT NULL      |
| courseId  | INTEGER | FOREIGN KEY, NOT NULL      |
| date      | DATE    | NOT NULL                   |
| status    | ENUM    | 'present', 'absent', 'late'|

### Relationships
- One Student has many Grades (One-to-Many)
- One Course has many Grades (One-to-Many)
- One Student has many Attendances (One-to-Many)
- One Course has many Attendances (One-to-Many)

## 🚀 Installation

### Prerequisites
- Node.js (v20.6.0 or higher for `--env-file` support)
- npm (v6 or higher)

**Check your Node.js version:**
```bash
node --version  # Should be v20.6.0 or higher
```

If you're using an older version of Node.js, consider upgrading or use the dotenv package alternative.

### Step-by-Step Setup

1. **Clone or create the project directory**
   ```bash
   mkdir student-management-system
   cd student-management-system
   ```

2. **Initialize npm and install dependencies**
   ```bash
   npm init -y
   npm install express express-handlebars sequelize sqlite3
   npm install --save-dev sequelize-cli
   ```
   
   **Note**: We're using Node.js native `--env-file` and `--watch` flags (Node.js v20.6.0+), so no need for dotenv or nodemon packages.

3. **Create all project files**
   - Copy all files from the provided code structure
   - Ensure proper folder structure is maintained

4. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   - Edit `.env` file with your configuration
   - Default settings work out of the box for development

5. **Run database migrations**
   ```bash
   npm run db:migrate
   ```
   This will create the `database.sqlite` file and all tables.

6. **Start the server**
   ```bash
   npm start
   ```
   For development with auto-reload on file changes:
   ```bash
   npm run dev
   ```
   
   **Note**: Using Node.js native `--watch` flag for auto-reload (requires Node.js v18.11.0+)

7. **Access the application**
   - Open your browser and navigate to: `http://localhost:3000`

## 📖 Usage

### Adding Students

1. Navigate to **Students** page
2. Fill in the form with:
   - Student Name
   - ID Number (must be unique)
   - Major
   - Year (1-4)
3. Click **Add Student**

### Adding Courses

1. Navigate to **Courses** page
2. Fill in the form with:
   - Course Code (e.g., CS101)
   - Course Name
   - Instructor Name
3. Click **Add Course**

### Recording Grades

1. Navigate to **Grades** page
2. Add grades programmatically or through database
3. View all recorded grades in the table

### Viewing Reports

- **GPA Report**: Navigate to Reports → GPA Report
- **Attendance Report**: Click "View Attendance" on any course
- **Enrollment Report**: Navigate to Reports → Enrollment Report

## 🔌 API Routes

### Student Routes
```
GET  /students           - List all students
GET  /students/:id       - View student details
POST /students/create    - Create new student
```

### Course Routes
```
GET  /courses            - List all courses
POST /courses/create     - Create new course
```

### Grade Routes
```
GET  /grades             - List all grades
POST /grades/create      - Create new grade
```

### Report Routes
```
GET  /reports/gpa                    - GPA report for all students
GET  /reports/attendance/:courseId   - Attendance report for a course
GET  /reports/enrollment             - Enrollment report by major
```

## 📊 Database Normalization

This system implements **Third Normal Form (3NF)** to ensure data integrity and minimize redundancy:

### First Normal Form (1NF)
- All tables have primary keys
- Each column contains atomic values
- No repeating groups

### Second Normal Form (2NF)
- Meets 1NF requirements
- All non-key attributes fully depend on the primary key
- No partial dependencies (relevant for composite keys)

### Third Normal Form (3NF)
- Meets 2NF requirements
- No transitive dependencies
- Each non-key attribute depends only on the primary key

### Benefits of Normalization

1. **Eliminates Redundancy**: Student information stored once in Students table
2. **Maintains Data Integrity**: Changes to course instructor only need to update one record
3. **Prevents Anomalies**: 
   - Insert: Can add courses without students
   - Update: Changing instructor name doesn't affect multiple records
   - Delete: Removing a student doesn't delete course information

## 📈 Reports

### 1. GPA Report
Calculates student GPAs using the following grade scale:
- A: 4.0, A-: 3.7
- B+: 3.3, B: 3.0, B-: 2.7
- C+: 2.3, C: 2.0, C-: 1.7
- D+: 1.3, D: 1.0
- F: 0.0

**Calculation**: `GPA = Sum of Grade Points / Number of Courses`

### 2. Attendance Report
For a specific course, shows:
- Total classes attended (present)
- Total absences
- Times late
- Attendance percentage

**Calculation**: `Attendance % = (Present / Total Sessions) × 100`

### 3. Enrollment Report
Groups students by major and displays:
- Major name
- Number of students enrolled

Uses SQL GROUP BY for efficient aggregation.

## 🧪 Testing the System

### Sample Data Entry

**Add Sample Student:**
- Name: John Doe
- ID Number: STU001
- Major: Computer Science
- Year: 2

**Add Sample Course:**
- Course Code: CS101
- Name: Introduction to Programming
- Instructor: Dr. Smith

**Add Sample Grade:**
```javascript
// Using Sequelize in Node.js console or route
await Grade.create({
  studentId: 1,
  courseId: 1,
  grade: 'A'
});
```

**Add Sample Attendance:**
```javascript
await Attendance.create({
  studentId: 1,
  courseId: 1,
  date: '2024-01-15',
  status: 'present'
});
```

## 🔧 Configuration

### Environment Variables

The application uses Node.js native `--env-file` flag for loading environment variables. Copy `.env.example` to `.env` and customize:

```bash
# Application Settings
NODE_ENV=development          # development or production
PORT=3000                     # Server port
APP_NAME=Student Management System

# Database Settings (Default: SQLite)
DB_DIALECT=sqlite            # sqlite, postgres, mysql
DB_STORAGE=./database.sqlite # SQLite file path

# For PostgreSQL
# DB_DIALECT=postgres
# DB_HOST=localhost
# DB_PORT=5432
# DB_NAME=student_db
# DB_USER=postgres
# DB_PASSWORD=your_password

# For MySQL
# DB_DIALECT=mysql
# DB_HOST=localhost
# DB_PORT=3306
# DB_NAME=student_db
# DB_USER=root
# DB_PASSWORD=your_password

# Security
SESSION_SECRET=your-secret-key

# Logging
LOG_LEVEL=info               # debug, info, warn, error
```

**Why Native `--env-file`?**
- No external dependencies (no dotenv package needed)
- Built into Node.js v20.6.0+
- Faster and more efficient
- One less package to maintain

### Switching Databases

**SQLite (Default - No setup needed)**
```bash
DB_DIALECT=sqlite
DB_STORAGE=./database.sqlite
```

**PostgreSQL**
```bash
npm install pg pg-hstore
```
Update `.env`:
```bash
DB_DIALECT=postgres
DB_HOST=localhost
DB_PORT=5432
DB_NAME=student_db
DB_USER=postgres
DB_PASSWORD=your_password
```

**MySQL**
```bash
npm install mysql2
```
Update `.env`:
```bash
DB_DIALECT=mysql
DB_HOST=localhost
DB_PORT=3306
DB_NAME=student_db
DB_USER=root
DB_PASSWORD=your_password
```

## 📝 Scripts

### Server Commands

```bash
npm start              # Start production server
npm run dev            # Start development server with auto-reload
```

### Database Commands

#### Migration Commands
```bash
npm run db:migrate                    # Run all pending migrations
npm run db:undo                       # Rollback last migration
npm run db:generate migration-name    # Generate new migration file
```

**Examples:**
```bash
# Generate a new migration
npm run db:generate add-email-to-students

# The generated file will be in migrations/ folder
# Edit it, then run:
npm run db:migrate

# If something goes wrong, rollback:
npm run db:undo
```

#### Model Generation Commands
```bash
npm run db:model ModelName -- --attributes field1:type,field2:type
```

**Examples:**
```bash
# Generate Teacher model with migration
npm run db:model Teacher -- --attributes name:string,subject:string,email:string

# Generate Department model
npm run db:model Department -- --attributes name:string,code:string
```

#### Seeding Commands
```bash
npm run db:seed        # Run all seeders to populate database with sample data
```

**To create a seeder:**
```bash
npx sequelize-cli seed:generate --name demo-students
# Edit the generated file in seeders/
npm run db:seed
```

### Complete Database Workflow

**Starting Fresh:**
```bash
# 1. Delete existing database
rm database.sqlite

# 2. Run migrations
npm run db:migrate

# 3. (Optional) Seed with sample data
npm run db:seed

# 4. Start server
npm run dev
```

**Adding New Feature:**
```bash
# 1. Generate migration
npm run db:generate add-phone-to-students

# 2. Edit migration file in migrations/
# Add your changes (add column, create table, etc.)

# 3. Run migration
npm run db:migrate

# 4. Update your model if needed
# Edit models/Student.js

# 5. Test changes
npm run dev
```

**Rollback Changes:**
```bash
# Undo last migration
npm run db:undo

# Check what migrations have run
npx sequelize-cli db:migrate:status
```

## 🛡 Error Handling

The application includes basic error handling:
- Try-catch blocks in all routes
- 500 status codes for server errors
- User-friendly error messages
- Database constraint validations

## 🚦 Future Enhancements

While keeping the system simple, potential additions could include:
- User authentication and authorization
- Student photo uploads
- Email notifications
- Export reports to PDF/CSV
- Advanced filtering and search
- Bulk data import

## 🤝 Contributing

This is an educational project demonstrating:
- Clean code architecture
- Database normalization
- MVC pattern
- RESTful API design

Feel free to fork and modify for your own learning purposes.

## 📄 License

This project is open source and available for educational purposes.

## 👨‍💻 Author

Created as a demonstration of a well-structured Express.js application with Sequelize ORM.

## 🆘 Troubleshooting

### Migration Errors
```bash
# Reset database
rm database.sqlite
npm run db:migrate

# Check migration status
npx sequelize-cli db:migrate:status

# Undo all migrations and start fresh
rm database.sqlite
npm run db:migrate
```

### Port Already in Use
```bash
# Change PORT in .env file
PORT=3001

# Or kill the process using the port
lsof -ti:3000 | xargs kill
```

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Environment Variables Not Loading
```bash
# Ensure .env file exists
cp .env.example .env

# Check file is in root directory
ls -la | grep .env

# Verify Node.js version supports --env-file
node --version  # Should be v20.6.0+

# Test manually
node --env-file=.env -e "console.log(process.env.PORT)"
```

### Watch Mode Not Working
```bash
# Verify Node.js version supports --watch
node --version  # Should be v18.11.0+

# Use alternative if older version
npm install --save-dev nodemon
# Update package.json: "dev": "nodemon server.js"
```

### Database Connection Failed
```bash
# For SQLite: Check file permissions
ls -la database.sqlite

# For PostgreSQL/MySQL: Verify credentials in .env
# Test connection manually
```

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review the code comments
3. Verify all files are in correct locations
4. Ensure migrations have run successfully

---

**Happy Coding! 🎉**