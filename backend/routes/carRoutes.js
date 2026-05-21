const express = require("express");
const db = require("../db");

const router = express.Router();

router.post("/", (req, res) => {
  const { PlateNumber, CarType, CarSize, DriverName, PhoneNumber, userId } =
    req.body;

  if (!PlateNumber || !CarType || !CarSize || !DriverName || !PhoneNumber || !userId) {
    return res.status(400).json({ message: "All car fields are required" });
  }

  const sql = `
    INSERT INTO car 
    (PlateNumber, CarType, CarSize, DriverName, PhoneNumber, userId)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [PlateNumber, CarType, CarSize, DriverName, PhoneNumber, userId],
    (error) => {
      if (error) {
        return res.status(500).json({
          message: "Failed to save car. Plate number may already exist.",
        });
      }

      res.json({ message: "Car saved successfully" });
    }
  );
});

router.get("/user/:userId", (req, res) => {
  const { userId } = req.params;

  const sql = `
    SELECT PlateNumber, CarType, CarSize, DriverName, PhoneNumber
    FROM car
    WHERE userId = ?
    ORDER BY PlateNumber DESC
  `;

  db.query(sql, [userId], (error, results) => {
    if (error) {
      return res.status(500).json({ message: "Failed to fetch cars" });
    }

    res.json(results);
  });
});

router.delete("/:plateNumber", (req, res) => {
  const { plateNumber } = req.params;

  db.query("DELETE FROM car WHERE PlateNumber = ?", [plateNumber], (error) => {
    if (error) {
      return res.status(500).json({
        message: "Failed to delete car. Delete related service records first.",
      });
    }

    res.json({ message: "Car deleted successfully" });
  });
});

module.exports = router;