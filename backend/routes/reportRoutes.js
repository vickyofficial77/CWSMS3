const express = require("express");
const db = require("../db");

const router = express.Router();

router.get("/daily", (req, res) => {
  const sql = `
    SELECT 
      c.PlateNumber,
      p.PackageName,
      p.PackageDescription,
      pay.AmountPaid,
      pay.PaymentDate
    FROM payment pay
    JOIN servicepackage sp ON pay.RecordNumber = sp.RecordNumber
    JOIN car c ON sp.PlateNumber = c.PlateNumber
    JOIN package p ON sp.PackageNumber = p.PackageNumber
    WHERE DATE(pay.PaymentDate) = CURDATE()
    ORDER BY pay.PaymentNumber DESC
  `;

  db.query(sql, (error, results) => {
    if (error) return res.status(500).json({ message: "Failed to generate daily report" });

    res.json(results);
  });
});

router.get("/bill/:recordNumber", (req, res) => {
  const { recordNumber } = req.params;

  const sql = `
    SELECT 
      sp.RecordNumber,
      sp.ServiceDate,
      c.PlateNumber,
      c.DriverName,
      c.PhoneNumber,
      p.PackageName,
      p.PackageDescription,
      p.PackagePrice,
      pay.AmountPaid,
      pay.PaymentDate
    FROM servicepackage sp
    JOIN car c ON sp.PlateNumber = c.PlateNumber
    JOIN package p ON sp.PackageNumber = p.PackageNumber
    LEFT JOIN payment pay ON sp.RecordNumber = pay.RecordNumber
    WHERE sp.RecordNumber = ?
  `;

  db.query(sql, [recordNumber], (error, results) => {
    if (error) return res.status(500).json({ message: "Failed to generate bill" });

    if (results.length === 0) {
      return res.status(404).json({ message: "Record not found" });
    }

    res.json(results[0]);
  });
});

module.exports = router;