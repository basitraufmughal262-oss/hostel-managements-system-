require("dotenv").config();
const express = require("express");
const cors = require("cors");
const pool = require("./config/db");

const roomsRouter = require("./routes/rooms");
const studentsRouter = require("./routes/students");
const feesRouter = require("./routes/fees");
const complaintsRouter = require("./routes/complaints");

const app = express();
const PORT = Number(process.env.PORT || 5000);

app.use(cors());
app.use(express.json());

app.get("/api/health", async (_req, res, next) => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "ok", database: "connected" });
  } catch (err) {
    next(err);
  }
});

app.use("/api/rooms", roomsRouter);
app.use("/api/students", studentsRouter);
app.use("/api/fees", feesRouter);
app.use("/api/complaints", complaintsRouter);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Hostel Management Backend running on port ${PORT}`);
});
