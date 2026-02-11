-- สร้าง table order ในฐานข้อมูล flower_shop_db_update
-- รัน SQL นี้ใน phpMyAdmin

CREATE TABLE IF NOT EXISTS `order` (
  order_id VARCHAR(20) PRIMARY KEY,
  customer_name VARCHAR(100) NOT NULL,
  delivery_address VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  items TEXT,
  order_status VARCHAR(50) DEFAULT 'assigned',
  distance VARCHAR(50),
  estimated_time VARCHAR(100),
  delivered_time DATETIME,
  order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- เพิ่มข้อมูล order ทดสอบ
INSERT IGNORE INTO `order` (order_id, customer_name, delivery_address, phone, items, order_status, distance, estimated_time) VALUES 
('ORD7F8K2M', 'เอกกี้ ขยี้ใจ', '153 ต.อะไรเนี่ย อ.ว้ะฮู้ว จ.ยะเฮ้ย 63999', '089-223-4555', 'ช่อดอกไม้ กุหลาบ ดาวเรือง (กลาง) x2', 'assigned', '2.5 กม.', '15 นาที'),
('ORD9X2L5N', 'มาลาเกด้อน มาลอนเกด้า', '99/1 ต.พลูโต อ.ยูเรนัส จ.สุริยะ 99999', '088-352-4052', 'ดอกไม้สุดเจ๋ง x1', 'assigned', '4.2 กม.', '25 นาที'),
('ORDM4P8Q1', 'ฟองดุว สู้ๆ', '62/5 ต.ชาติไรนะ อ.ไทย จ.อิอิ 53200', '093-111-3234', 'แจกันสุดโหด x2', 'delivered', '3.1 กม.', NULL);

-- ตรวจสอบข้อมูล
SELECT * FROM `order`;
