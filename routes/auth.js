const express = require('express');
const router = express.Router();
const db = require('../config/database');
const bcrypt = require("bcryptjs");

router.post('/register', (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ message: "All fields (name, email, password) are required" });
  }

  const hashedPassword = bcrypt.hashSync(password, 10);

  const query = `INSERT INTO users (name, email, password) VALUES (?, ?, ?)`;

  db.query(query, [username, email, hashedPassword], (err) => {
    if (err) {
      return res.status(400).json({ message: "Email or Username already exists", error: err });
    }
    res.json({ message: "User registered successfully!" });
  });
});

module.exports = router;
