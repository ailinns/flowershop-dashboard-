import express from "express";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import db from "../db.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const router = express.Router();

// Setup multer for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../uploads"));
  },
  filename: (req, file, cb) => {
    const timestamp = Date.now();
    const ext = path.extname(file.originalname);
    cb(null, `florist_order_${timestamp}${ext}`);
  }
});
const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|gif/i;
    if (allowed.test(path.extname(file.originalname))) {
      cb(null, true);
    } else {
      cb(new Error("Only image files allowed"));
    }
  }
});

console.log("Order router initialized");

router.get("/", async (req, res) => {
  try {
    console.log("GET /api/orders/ called");
    // Check if table exists first
    const [tables] = await db.query("SHOW TABLES LIKE 'order'");
    console.log("Order table exists:", tables.length > 0);
    
    if (tables.length === 0) {
      return res.status(404).json({ message: "Order table not found" });
    }
    
    const [rows] = await db.query("SELECT * FROM `order`");
    console.log("Orders fetched successfully:", rows.length);
    res.json(rows);
  } catch (err) {
    console.error("Order fetch error:", err.message || JSON.stringify(err));
    console.error("Full error:", err);
    res.status(500).json({ message: "Server error", details: err.message });
  }
});

// Get single order with cart items
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query('SELECT * FROM `order` WHERE order_id = ?', [id]);
    if (!rows || rows.length === 0) return res.status(404).json({ message: 'Order not found' });
    const order = rows[0];

    // fetch shopping cart items if table exists
    try {
      const [cartRows] = await db.query('SELECT * FROM shopping_cart WHERE order_id = ?', [id]);
      order.cart_items = cartRows;
    } catch (e) {
      // if shopping_cart table missing, ignore
      console.warn('shopping_cart query failed', e.message || e);
      order.cart_items = [];
    }

    res.json(order);
  } catch (err) {
    console.error('Order fetch by id error:', err.message || err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Get orders by status for rider
router.get("/status/:status", async (req, res) => {
  try {
    const { status } = req.params;
    const [rows] = await db.query(
      "SELECT * FROM `order` WHERE order_status = ?",
      [status]
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Get all orders with their status grouped
router.get("/list/all", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM `order` ORDER BY order_status, order_date DESC"
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Update order status
router.patch('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { order_status } = req.body;
    if (!order_status) {
      return res.status(400).json({ message: 'order_status is required' });
    }

    const [result] = await db.query(
      'UPDATE `order` SET order_status = ? WHERE order_id = ?',
      [order_status, id]
    );

    if (result && result.affectedRows === 0) {
      return res.status(404).json({ message: 'Order not found' });
    }

    const [rows] = await db.query('SELECT * FROM `order` WHERE order_id = ?', [id]);
    res.json(rows[0]);
  } catch (err) {
    console.error('Order update error:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Fallback POST endpoint for clients that can't send PATCH
router.post('/:id/update-status', async (req, res) => {
  try {
    const { id } = req.params;
    const { order_status } = req.body;
    if (!order_status) {
      return res.status(400).json({ message: 'order_status is required' });
    }
    const [result] = await db.query(
      'UPDATE `order` SET order_status = ? WHERE order_id = ?',
      [order_status, id]
    );
    if (result && result.affectedRows === 0) {
      return res.status(404).json({ message: 'Order not found' });
    }
    const [rows] = await db.query('SELECT * FROM `order` WHERE order_id = ?', [id]);
    res.json(rows[0]);
  } catch (err) {
    console.error('Order update (POST) error:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// POST endpoint for uploading image and updating status
router.post('/:id/complete', upload.single('florist_image'), async (req, res) => {
  try {
    const { id } = req.params;
    const { order_status } = req.body;

    console.log('POST /complete called for order:', id);
    console.log('Request body:', req.body);
    console.log('File uploaded:', req.file ? `${req.file.filename} (${req.file.size} bytes)` : 'No file');
    console.log('order_status:', order_status);

    if (!order_status) {
      console.error('order_status is required but not provided');
      return res.status(400).json({ message: 'order_status is required' });
    }

    // Build image path if file was uploaded
    let imagePath = null;
    if (req.file) {
      imagePath = `/uploads/${req.file.filename}`;
      console.log('Image path set to:', imagePath);
    }

    // Update order status and optionally image path
    let updateQuery = 'UPDATE `order` SET order_status = ?';
    let params = [order_status];

    if (imagePath) {
      updateQuery += ', florist_photo_url = ?';
      params.push(imagePath);
    }

    updateQuery += ' WHERE order_id = ?';
    params.push(id);

    console.log('Update query:', updateQuery);
    console.log('Update params:', params);

    const [result] = await db.query(updateQuery, params);

    console.log('Update result:', result);

    if (result && result.affectedRows === 0) {
      console.error('Order not found:', id);
      return res.status(404).json({ message: 'Order not found' });
    }

    const [rows] = await db.query('SELECT * FROM `order` WHERE order_id = ?', [id]);
    console.log('Returning updated order:', rows[0]);
    res.json(rows[0]);
  } catch (err) {
    console.error('Order complete (image + status) error:', err.message);
    console.error('Full error stack:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

export default router;
