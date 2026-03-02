const express = require("express"); 
const sqlite3 = require("sqlite3").verbose(); 
const app = express(); 
const port = 3000; 

// Middleware 
app.use(express.json());

// Connect to database 
const db = new sqlite3.Database('./database/university.db');

// GET all courses
app.get("/api/courses", (req, res) => {
  db.all("SELECT * FROM courses", [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// GET course by ID
app.get("/api/courses/:id", (req, res) => {
  const { id } = req.params;

  db.get("SELECT * FROM courses WHERE id = ?", [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!row) {
      return res.status(404).json({ message: "Course not found" });
    }
    res.json(row);
  });
});

// POST create new course
app.post("/api/courses", (req, res) => {
  const { title, description, instructor } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }

  const sql = `
    INSERT INTO courses (title, description, instructor)
    VALUES (?, ?, ?)
  `;

  db.run(sql, [title, description, instructor], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.status(201).json({
      id: this.lastID,
      title,
      description,
      instructor,
    });
  });
});

// PUT update course
app.put("/api/courses/:id", (req, res) => {
  const { id } = req.params;
  const { title, description, instructor } = req.body;

  const sql = `
    UPDATE courses
    SET title = ?, description = ?, instructor = ?
    WHERE id = ?
  `;

  db.run(sql, [title, description, instructor, id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (this.changes === 0) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.json({ message: "Course updated successfully" });
  });
});

// DELETE course
app.delete("/api/courses/:id", (req, res) => {
  const { id } = req.params;

  db.run("DELETE FROM courses WHERE id = ?", [id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (this.changes === 0) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.json({ message: "Course deleted successfully" });
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});