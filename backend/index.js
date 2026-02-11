import express from "express";
import cors from "cors";

import productRoutes from "./routes/product.js";
import branchRoutes from "./routes/branch.js";
import roleRoutes from "./routes/role.js";
import employeeRoutes from "./routes/employee.js";
import orderRoutes from "./routes/order.js";

const app = express();

app.use(cors());
app.use(express.json());

console.log("about to setup logger");

// Global request logger
app.use((req, res, next) => {
  console.log(`REQUEST: ${req.method} ${req.path}`);
  next();
});

// Serve uploaded images
import path from "path";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// เชื่อม API routes
console.log("Mounting API routes...");
app.use("/api/products", productRoutes);
console.log("  /api/products mounted");
app.use("/api/branches", branchRoutes);
console.log("  /api/branches mounted");
app.use("/api/roles", roleRoutes);
console.log("  /api/roles mounted");
app.use("/api/employees", employeeRoutes);
console.log("  /api/employees mounted");
app.use("/api/orders", orderRoutes);
console.log("  /api/orders mounted");

// test
app.get("/", (req, res) => {
  res.send("Flower Shop API is running");
});

// Error handler
app.use((err, req, res, next) => {
  console.error("Error caught:", err.message || err);
  res.status(500).json({ message: "Internal error", error: err.message });
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
