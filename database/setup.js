// Import sqlite3 package
const sqlite3 = require('sqlite3').verbose();

// Create a new sqlite3 database
const db = new sqlite3.Database('./university.db', (err) => {
  if (err) {
    console.error('Error creating database:', err.message);
  } else {
    console.log('Connected to university.db database.');
  }
});

// Create the courses table
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS courses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      courseCode TEXT,
      title TEXT,
      credits INTEGER,
      description TEXT,
      semester TEXT
    )
  `, (err) => {
    if (err) {
      console.error('Error creating courses table:', err.message);
    } else {
      console.log('Courses table created successfully.');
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