const express = require("express");
const pool = require("../config/db");
const asyncHandler = require("../utils/asyncHandler");

const router = express.Router();

router.get(
  "/",
  asyncHandler(async (_req, res) => {
    const [rows] = await pool.query("SELECT * FROM complaints ORDER BY id DESC");
    res.json(rows);
  })
);

router.post(
  "/",
  asyncHandler(async (req, res) => {
    const { student_id, title, description } = req.body;
    if (!student_id || !title || !description) {
      return res.status(400).json({ error: "student_id, title, and description are required" });
    }

    const [result] = await pool.query(
      "INSERT INTO complaints (student_id, title, description) VALUES (?, ?, ?)",
      [Number(student_id), title.trim(), description.trim()]
    );
    res.status(201).json({ id: result.insertId, student_id, title, description, status: "open" });
  })
);

router.patch(
  "/:id",
  asyncHandler(async (req, res) => {
    const { status } = req.body;
    if (!["open", "in_progress", "resolved"].includes(status)) {
      return res.status(400).json({ error: "Invalid status value" });
    }

    const [result] = await pool.query("UPDATE complaints SET status = ? WHERE id = ?", [
      status,
      Number(req.params.id),
    ]);
    if (!result.affectedRows) {
      return res.status(404).json({ error: "Complaint not found" });
    }
    res.json({ id: Number(req.params.id), status });
  })
);

module.exports = router;
