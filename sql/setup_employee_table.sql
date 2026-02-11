-- ตรวจสอบและสร้าง table structure ถ้ายังไม่มี

-- 1. สร้าง role table
CREATE TABLE IF NOT EXISTS role (
  role_id INT PRIMARY KEY,
  role_name VARCHAR(50) NOT NULL UNIQUE
);

-- 2. สร้าง branch table
CREATE TABLE IF NOT EXISTS branch (
  branch_id INT PRIMARY KEY AUTO_INCREMENT,
  branch_name VARCHAR(100) NOT NULL,
  location VARCHAR(100)
);

-- 3. สร้าง employee table
CREATE TABLE IF NOT EXISTS employee (
  employee_id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(100) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role_id INT NOT NULL,
  branch_id INT NOT NULL,
  name VARCHAR(100),
  surname VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (role_id) REFERENCES role(role_id),
  FOREIGN KEY (branch_id) REFERENCES branch(branch_id)
);

-- 4. ลบข้อมูลเก่า (ไม่บังคับ)
-- TRUNCATE TABLE employee;
-- TRUNCATE TABLE branch;
-- TRUNCATE TABLE role;

-- 5. เพิ่มข้อมูล role
INSERT INTO role (role_id, role_name) VALUES 
(1, 'Cashier'),
(2, 'Rider'),
(3, 'Manager'),
(4, 'Florist'),
(5, 'Executive')
ON DUPLICATE KEY UPDATE role_name = VALUES(role_name);

-- 6. เพิ่มข้อมูล branch
INSERT INTO branch (branch_id, branch_name, location) VALUES 
(1, 'Main Branch', 'Bangkok')
ON DUPLICATE KEY UPDATE branch_name = VALUES(branch_name);

-- 7. เพิ่มข้อมูล employee สำหรับทดสอบ
INSERT INTO employee (username, password_hash, role_id, branch_id, name, surname) VALUES 
('cashier1', 'password123', 1, 1, 'John', 'Doe'),
('rider1', 'password123', 2, 1, 'Jane', 'Smith'),
('manager1', 'password123', 3, 1, 'Bob', 'Johnson'),
('florist1', 'password123', 4, 1, 'Alice', 'Williams'),
('executive1', 'password123', 5, 1, 'Charlie', 'Brown')
ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash);

-- 8. ตรวจสอบข้อมูล
SELECT 'Role Table:' as '';
SELECT * FROM role;

SELECT 'Branch Table:' as '';
SELECT * FROM branch;

SELECT 'Employee Table:' as '';
SELECT * FROM employee;
