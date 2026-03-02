// Import sqlite3 package
const sqlite3 = require('sqlite3').verbose();

// Connect to the sqlite3 database (university.db)
const db = new sqlite3.Database('./university.db', (err) => {
  if (err) {
    console.error('Error connecting to database:', err.message);
  } else {
    console.log('Connected to university.db database.');
  }
});

// Insert courses
db.serialize(() => {
  const insertCourse = db.prepare(`
    INSERT INTO courses (courseCode, title, credits, description, semester)
    VALUES (?, ?, ?, ?, ?)
  `);

  // Insert multiple courses
  insertCourse.run("CS101", "Intro Programming", 3, "Learn Python basics", "Fall 2024");
  insertCourse.run("BIO120", "General Biology", 3, "Introduction to biological principles", "Fall 2024");
  insertCourse.run("MATH150", "Calculus I", 4, "Basic calculus", "Fall 2024");
  insertCourse.run("ENG101", "Composition I", 3, "Academic writing and critical thinking", "Spring 2025");
  insertCourse.run("ME210", "Thermodynamics", 3, "Principles of thermodynamics and heat transfer", "Spring 2025");
  insertCourse.run("CS301", "Database Systems", 3, "Design and implementation of database systems", "Fall 2024");
  insertCourse.run("PHYS201", "Physics II", 4, "Electricity, magnetism, and modern physics", "Spring 2025");
  insertCourse.run("CS201", "Data Structures", 4, "Study of fundamental data structures and algorithms", "Spring 2025");


  insertCourse.finalize((err) => {
    if (err) {
      console.error('Error inserting courses:', err.message);
    } else {
      console.log('Courses inserted successfully.');
    }
  });
});

// Close the database connection
db.close((err) => {
  if (err) {
    console.error('Error closing database:', err.message);
  } else {
    console.log('Database connection closed.');
  }
});