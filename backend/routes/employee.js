import express from "express";
import db from "../db.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM employee");
  res.json(rows);
});

router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    const [rows] = await db.query(
      "SELECT * FROM employee WHERE username = ?",
      [username]
    );

    if (rows.length === 0) {
      return res.status(401).json({ message: "ไม่พบผู้ใช้" });
    }

    const user = rows[0];

    // ⚠️ ตอนนี้ยังเทียบ plain text (ยังไม่ hash)
    if (user.password_hash !== password) {
      return res.status(401).json({ message: "รหัสผ่านไม่ถูกต้อง" });
    }

    res.json({
      message: "เข้าสู่ระบบสำเร็จ",
      role_id: user.role_id,
      user: {
        employee_id: user.employee_id,
        username: user.username,
        role_id: user.role_id,
        branch_id: user.branch_id,
        name: user.name,
        surname: user.surname
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
