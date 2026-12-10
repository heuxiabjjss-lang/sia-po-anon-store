const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json({ limit: "10kb" }));

let farmData = {
  status: "offline",
  rounds: 0,
  farmTime: 0,
  gems: 0,
  shells: 0,
  note: "รอรับข้อมูล",
  updatedAt: null
};

app.get("/", (req, res) => {
  res.json({
    message: "Sia Po Anon API is running",
    status: "online"
  });
});

app.get("/api/status", (req, res) => {
  res.json(farmData);
});

app.post("/api/status", (req, res) => {
  const { status, rounds, farmTime, gems, shells, note } = req.body;

  if (
    !["online", "offline"].includes(status) ||
    ![rounds, farmTime, gems, shells].every(
      value => Number.isFinite(value) && value >= 0
    )
  ) {
    return res.status(400).json({ error: "Invalid data" });
  }

  farmData = {
    status,
    rounds,
    farmTime,
    gems,
    shells,
note: typeof note === "string" ? note.slice(0, 100) : "รับข้อมูลแล้ว",
updatedAt: new Date().toISOString()
  };

  res.json({ success: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API running on port ${PORT}`);
});

