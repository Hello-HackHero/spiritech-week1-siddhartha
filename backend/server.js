const express = require("express");
const cors = require("cors");

const app = express();

// FRONTEND_URL can hold several origins separated by commas,
// e.g. "http://localhost:5173,https://your-app.vercel.app"
const allowed = (process.env.FRONTEND_URL || "http://localhost:5173")
  .split(",")
  .map((url) => url.trim());

app.use(cors({ origin: allowed }));
app.use(express.json());

// Health check: used by Render and by us to confirm the API is awake.
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// Demo data for Week 1. No database yet, so tasks reset on restart.
app.get("/api/tasks", (req, res) => {
  res.json([
    { id: 1, title: "Learn Git and deploy an app", done: false },
    { id: 2, title: "Finish networking lab", done: false },
    { id: 3, title: "Audit spiritech.in on desktop and mobile", done: false },
  ]);
});

const port = process.env.PORT || 3000;
app.listen(port, "0.0.0.0", () => {
  console.log(`Backend listening on port ${port}`);
});
