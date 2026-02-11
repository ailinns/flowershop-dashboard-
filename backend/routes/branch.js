import express from "express";
import db from "../db.js";

const router = express.Router();

// GET all branches
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM branch");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
export async function loadBranches() {
  try {
    const res = await fetch("http://localhost:3001/api/branches")
    const branches = await res.json()

    const container = document.getElementById("branch-list")
    container.innerHTML = ""

    branches.forEach(b => {
      const li = document.createElement("li")
      li.textContent = `${b.branch_name} (${b.location})`
      container.appendChild(li)
    })
  } catch (err) {
    console.error("โหลดสาขาไม่ได้", err)
  }
}
