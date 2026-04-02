const express = require('express');
const router = express.Router();
const db = require('../db');

// Signup
router.post('/signup', (req, res) => {
  const { email, password } = req.body;
  db.query("INSERT INTO users (email, password) VALUES (?, ?)", [email, password], (err) => {
    if (err) return res.status(500).send("Email already registered");
    res.send({ message: "Signup successful" });
  });
});

// Login
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  db.query("SELECT * FROM users WHERE email = ? AND password = ?", [email, password], (err, result) => {
    if (err) return res.status(500).send("Database error");
    if (result.length === 0) return res.status(401).send({ message: "Invalid credentials" });
    res.send({ message: "Login successful" });
  });
});

module.exports = router;
