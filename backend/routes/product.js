import express from "express";
import db from "../db.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM product");
  res.json(rows);
});

export default router;

export async function loadProducts() {
  try {
    const res = await fetch("http://localhost:3001/api/products")
    const products = await res.json()

    const container = document.getElementById("product-list")
    container.innerHTML = ""

    products.forEach(p => {
      const div = document.createElement("div")
      div.className = "card"
      div.innerHTML = `
        <h3>${p.product_name}</h3>
        <p>ราคา: ${p.price} บาท</p>
        <p>คงเหลือ: ${p.stock}</p>
      `
      container.appendChild(div)
    })
  } catch (err) {
    console.error("โหลดสินค้าไม่ได้", err)
  }
}
