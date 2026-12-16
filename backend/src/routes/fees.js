const express = require("express");
const pool = require("../config/db");
const asyncHandler = require("../utils/asyncHandler");

const router = express.Router();

router.get(
  "/",
  asyncHandler(async (_req, res) => {
    const [rows] = await pool.query("SELECT * FROM fee_payments ORDER BY id DESC");
    res.json(rows);
  })
);

router.post(
  "/",
  asyncHandler(async (req, res) => {
    const { student_id, amount, billing_month, status = "pending" } = req.body;
    if (!student_id || amount === undefined || !billing_month) {
      return res.status(400).json({ error: "student_id, amount, and billing_month are required" });
    }

    const paidAt = status === "paid" ? new Date() : null;
    const [result] = await pool.query(
      "INSERT INTO fee_payments (student_id, amount, billing_month, status, paid_at) VALUES (?, ?, ?, ?, ?)",
      [Number(student_id), Number(amount), billing_month.trim(), status, paidAt]
    );
    res.status(201).json({ id: result.insertId, student_id, amount, billing_month, status });
  })
);

module.exports = router;
