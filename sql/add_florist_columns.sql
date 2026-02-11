-- Add florist-related columns to the order table
-- Run this after the order table has been created

ALTER TABLE `order` ADD COLUMN florist_photo_url VARCHAR(255) DEFAULT NULL;
ALTER TABLE `order` ADD COLUMN florist_steps JSON DEFAULT NULL;
ALTER TABLE `order` ADD COLUMN total_amount DECIMAL(10, 2) DEFAULT 0.00;
ALTER TABLE `order` ADD COLUMN customer_id INT DEFAULT NULL;
ALTER TABLE `order` ADD COLUMN order_code VARCHAR(20) DEFAULT NULL;
ALTER TABLE `order` ADD COLUMN customer_note TEXT DEFAULT NULL;
ALTER TABLE `order` ADD COLUMN created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP;

-- Verify the changes
DESCRIBE `order`;
