const express = require("express");
const pool = require("../config/db");
const asyncHandler = require("../utils/asyncHandler");

const router = express.Router();

router.get(
  "/",
  asyncHandler(async (_req, res) => {
    const [rows] = await pool.query("SELECT * FROM students ORDER BY id DESC");
    res.json(rows);
  })
);

router.post(
  "/",
  asyncHandler(async (req, res) => {
    const { full_name, email, phone, room_id = null } = req.body;
    if (!full_name || !email || !phone) {
      return res.status(400).json({ error: "full_name, email, and phone are required" });
    }

    const [result] = await pool.query(
      "INSERT INTO students (full_name, email, phone, room_id) VALUES (?, ?, ?, ?)",
      [full_name.trim(), email.trim(), phone.trim(), room_id || null]
    );
    res.status(201).json({ id: result.insertId, full_name, email, phone, room_id });
  })
);

module.exports = router;
