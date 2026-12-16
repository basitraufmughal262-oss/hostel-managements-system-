const express = require("express");
const pool = require("../config/db");
const asyncHandler = require("../utils/asyncHandler");

const router = express.Router();

router.get(
  "/",
  asyncHandler(async (_req, res) => {
    const [rows] = await pool.query("SELECT * FROM rooms ORDER BY room_number ASC");
    res.json(rows);
  })
);

router.post(
  "/",
  asyncHandler(async (req, res) => {
    const { room_number, capacity, monthly_rent } = req.body;
    if (!room_number || !capacity || monthly_rent === undefined) {
      return res.status(400).json({ error: "room_number, capacity, and monthly_rent are required" });
    }

    const [result] = await pool.query(
      "INSERT INTO rooms (room_number, capacity, monthly_rent) VALUES (?, ?, ?)",
      [room_number.trim(), Number(capacity), Number(monthly_rent)]
    );
    res.status(201).json({ id: result.insertId, room_number, capacity, monthly_rent });
  })
);

module.exports = router;
