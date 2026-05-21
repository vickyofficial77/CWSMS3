const express = require("express");
const bcrypt = require("bcryptjs");
const db = require("../db");

const router = express.Router();

router.post("/register", async (req, res) => {
  const { firstName, lastName, username, password } = req.body;

  if (!firstName || !lastName || !username || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const sql = `
    INSERT INTO users (firstName, lastName, username, password)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [firstName, lastName, username, hashedPassword], (error) => {
    if (error) {
      return res.status(500).json({
        message: "Username already exists or server error",
      });
    }

    res.json({ message: "User registered successfully" });
  });
});

router.post("/login", (req, res) => {
  const { username, password } = req.body;

  db.query("SELECT * FROM users WHERE username = ?", [username], async (error, results) => {
    if (error) return res.status(500).json({ message: "Server error" });

    if (results.length === 0) {
      return res.status(401).json({ message: "Invalid username or password" });
    }

    const user = results[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid username or password" });
    }

    res.json({
      message: "Login successful",
      user: {
        userId: user.userId,
        firstName: user.firstName,
        lastName: user.lastName,
        username: user.username,
      },
    });
  });
});

router.post("/logout", (req, res) => {
  res.json({ message: "Logged out successfully" });
});

router.get("/profile/:userId", (req, res) => {
  const { userId } = req.params;

  const sql = `
    SELECT userId, firstName, lastName, username
    FROM users
    WHERE userId = ?
  `;

  db.query(sql, [userId], (error, results) => {
    if (error) return res.status(500).json({ message: "Server error" });

    if (results.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(results[0]);
  });
});

router.put("/change-password/:userId", (req, res) => {
  const { userId } = req.params;
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    return res.status(400).json({ message: "All fields are required" });
  }

  db.query("SELECT * FROM users WHERE userId = ?", [userId], async (error, results) => {
    if (error) return res.status(500).json({ message: "Server error" });

    if (results.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    const user = results[0];
    const isMatch = await bcrypt.compare(currentPassword, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Current password is incorrect" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    db.query(
      "UPDATE users SET password = ? WHERE userId = ?",
      [hashedPassword, userId],
      (updateError) => {
        if (updateError) {
          return res.status(500).json({ message: "Failed to change password" });
        }

        res.json({ message: "Password changed successfully" });
      }
    );
  });
});

router.delete("/delete-account/:userId", (req, res) => {
  const { userId } = req.params;
  const { password } = req.body;

  if (!password) {
    return res.status(400).json({ message: "Password is required" });
  }

  db.query("SELECT * FROM users WHERE userId = ?", [userId], async (error, results) => {
    if (error) return res.status(500).json({ message: error.sqlMessage || "Server error" });

    if (results.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    const user = results[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Password is incorrect" });
    }

    db.beginTransaction((txError) => {
      if (txError) return res.status(500).json({ message: "Transaction failed" });

      db.query(
        `DELETE pay FROM payment pay
         JOIN servicepackage sp ON pay.RecordNumber = sp.RecordNumber
         WHERE sp.userId = ?`,
        [userId],
        (err) => {
          if (err) return db.rollback(() => res.status(500).json({ message: err.sqlMessage }));

          db.query("DELETE FROM payment WHERE userId = ?", [userId], (err) => {
            if (err) return db.rollback(() => res.status(500).json({ message: err.sqlMessage }));

            db.query("DELETE FROM servicepackage WHERE userId = ?", [userId], (err) => {
              if (err) return db.rollback(() => res.status(500).json({ message: err.sqlMessage }));

              db.query("DELETE FROM car WHERE userId = ?", [userId], (err) => {
                if (err) return db.rollback(() => res.status(500).json({ message: err.sqlMessage }));

                db.query("DELETE FROM package WHERE userId = ?", [userId], (err) => {
                  if (err) return db.rollback(() => res.status(500).json({ message: err.sqlMessage }));

                  db.query("DELETE FROM users WHERE userId = ?", [userId], (err) => {
                    if (err) {
                      return db.rollback(() =>
                        res.status(500).json({ message: err.sqlMessage || "Failed to delete account" })
                      );
                    }

                    db.commit((err) => {
                      if (err) return db.rollback(() => res.status(500).json({ message: "Commit failed" }));

                      res.json({
                        message: "Account and all related records deleted successfully",
                      });
                    });
                  });
                });
              });
            });
          });
        }
      );
    });
  });
});

module.exports = router;