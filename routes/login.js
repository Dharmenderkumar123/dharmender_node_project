const express = require('express');
const router = express.Router();
const db = require('../config/database');
const bcrypt = require("bcryptjs");

router.post('/login',(req,res)=>{
    const {email,password} = req.body

        switch (true) {
        case !email:
        return res.status(400).json({ message: "Email is required" });

        case !password:
        return res.status(400).json({ message: "Password is required" });

        default:
        break;
    }

   const query = `SELECT * FROM users WHERE email = ?`;
    db.query(query, [email], (err, results) => {
    if (err) {
      return res.status(500).json({ message: "Database error", error: err });
    }

  
    switch (true) {
      case results.length === 0:
        return res.status(401).json({ message: "User not found" });
    }

    const user = results[0];

    const passwordMatch = bcrypt.compareSync(password, user.password);

    switch (true) {
      case !passwordMatch:
        return res.status(401).json({ message: "Invalid password" });
    }

    res.json({
      message: "Login successful",
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
      }
    });
  });
});

module.exports = router;

