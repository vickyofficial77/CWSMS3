const express = require("express");
const db = require("../db");

const router = express.Router();

router.post("/", (req, res) => {
  const { PackageName, PackageDescription, PackagePrice, userId } = req.body;

  if (!PackageName || !PackageDescription || !PackagePrice || !userId) {
    return res.status(400).json({ message: "All package fields are required" });
  }

  const sql = `
    INSERT INTO package
    (PackageName, PackageDescription, PackagePrice, userId)
    VALUES (?, ?, ?, ?)
  `;

  db.query(
    sql,
    [PackageName, PackageDescription, PackagePrice, userId],
    (error) => {
      if (error) {
        return res.status(500).json({ message: "Failed to save package" });
      }

      res.json({ message: "Package saved successfully" });
    }
  );
});

router.get("/user/:userId", (req, res) => {
  const { userId } = req.params;

  const sql = `
    SELECT PackageNumber, PackageName, PackageDescription, PackagePrice
    FROM package
    WHERE userId = ?
    ORDER BY PackageNumber DESC
  `;

  db.query(sql, [userId], (error, results) => {
    if (error) {
      return res.status(500).json({ message: "Failed to fetch packages" });
    }

    res.json(results);
  });
});

router.delete("/:id", (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM package WHERE PackageNumber = ?", [id], (error) => {
    if (error) {
      return res.status(500).json({
        message: "Failed to delete package. Delete related services first.",
      });
    }

    res.json({ message: "Package deleted successfully" });
  });
});

module.exports = router;