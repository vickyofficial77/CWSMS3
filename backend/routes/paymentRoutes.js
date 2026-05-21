const express = require("express");
const db = require("../db");

const router = express.Router();

router.post("/", (req, res) => {
  const { AmountPaid, PaymentDate, RecordNumber, userId } = req.body;

  if (!AmountPaid || !PaymentDate || !RecordNumber || !userId) {
    return res.status(400).json({ message: "All payment fields are required" });
  }

  const sql = `
    INSERT INTO payment
    (AmountPaid, PaymentDate, RecordNumber, userId)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [AmountPaid, PaymentDate, RecordNumber, userId], (error) => {
    if (error) {
      return res.status(500).json({ message: "Failed to save payment" });
    }

    res.json({ message: "Payment saved successfully" });
  });
});

router.get("/user/:userId", (req, res) => {
  const { userId } = req.params;

  const sql = `
    SELECT 
      pay.PaymentNumber,
      pay.AmountPaid,
      pay.PaymentDate,
      sp.RecordNumber,
      c.PlateNumber,
      c.DriverName,
      p.PackageName,
      p.PackagePrice
    FROM payment pay
    JOIN servicepackage sp ON pay.RecordNumber = sp.RecordNumber
    JOIN car c ON sp.PlateNumber = c.PlateNumber
    JOIN package p ON sp.PackageNumber = p.PackageNumber
    WHERE pay.userId = ?
    ORDER BY pay.PaymentNumber DESC
  `;

  db.query(sql, [userId], (error, results) => {
    if (error) {
      return res.status(500).json({ message: "Failed to fetch payments" });
    }

    res.json(results);
  });
});

module.exports = router;