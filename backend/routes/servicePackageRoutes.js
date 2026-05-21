const express = require("express");
const db = require("../db");

const router = express.Router();

router.post("/", (req, res) => {
  const { ServiceDate, PlateNumber, PackageNumber, userId } = req.body;

  if (!ServiceDate || !PlateNumber || !PackageNumber || !userId) {
    return res.status(400).json({ message: "All service fields are required" });
  }

  const sql = `
    INSERT INTO servicepackage
    (ServiceDate, PlateNumber, PackageNumber, userId)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [ServiceDate, PlateNumber, PackageNumber, userId], (error) => {
    if (error) {
      return res.status(500).json({ message: "Failed to save service record" });
    }

    res.json({ message: "Service record saved successfully" });
  });
});

router.get("/user/:userId", (req, res) => {
  const { userId } = req.params;

  const sql = `
    SELECT 
      sp.RecordNumber,
      sp.ServiceDate,
      c.PlateNumber,
      c.CarType,
      c.CarSize,
      c.DriverName,
      c.PhoneNumber,
      p.PackageNumber,
      p.PackageName,
      p.PackageDescription,
      p.PackagePrice
    FROM servicepackage sp
    JOIN car c ON sp.PlateNumber = c.PlateNumber
    JOIN package p ON sp.PackageNumber = p.PackageNumber
    WHERE sp.userId = ?
    ORDER BY sp.RecordNumber DESC
  `;

  db.query(sql, [userId], (error, results) => {
    if (error) {
      return res.status(500).json({ message: "Failed to fetch service records" });
    }

    res.json(results);
  });
});

router.put("/:id", (req, res) => {
  const { ServiceDate, PlateNumber, PackageNumber } = req.body;
  const { id } = req.params;

  const sql = `
    UPDATE servicepackage
    SET ServiceDate = ?, PlateNumber = ?, PackageNumber = ?
    WHERE RecordNumber = ?
  `;

  db.query(sql, [ServiceDate, PlateNumber, PackageNumber, id], (error) => {
    if (error) {
      return res.status(500).json({ message: "Failed to update service record" });
    }

    res.json({ message: "Service record updated successfully" });
  });
});

router.delete("/:id", (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM servicepackage WHERE RecordNumber = ?", [id], (error) => {
    if (error) {
      return res.status(500).json({
        message: "Failed to delete service. Delete related payment first.",
      });
    }

    res.json({ message: "Service deleted successfully" });
  });
});

module.exports = router;