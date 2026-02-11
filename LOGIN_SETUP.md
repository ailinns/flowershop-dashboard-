# Flower Shop Management UI - Login Setup Guide

## ขั้นตอนการเชื่อม Database และทดสอบ Login

### 1. ตรวจสอบว่า Database มี Table ที่จำเป็น

ให้รัน SQL ต่อไปนี้ในฐานข้อมูล `flower_shop_db`:

```sql
-- Check existing tables
SHOW TABLES;

-- If role table doesn't exist, create it
CREATE TABLE IF NOT EXISTS role (
  role_id INT PRIMARY KEY,
  role_name VARCHAR(50) NOT NULL
);

-- If branch table doesn't exist, create it
CREATE TABLE IF NOT EXISTS branch (
  branch_id INT PRIMARY KEY AUTO_INCREMENT,
  branch_name VARCHAR(100) NOT NULL,
  location VARCHAR(100)
);

-- If employee table doesn't exist, create it
CREATE TABLE IF NOT EXISTS employee (
  employee_id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role_id INT,
  branch_id INT,
  name VARCHAR(100),
  surname VARCHAR(100),
  FOREIGN KEY (role_id) REFERENCES role(role_id),
  FOREIGN KEY (branch_id) REFERENCES branch(branch_id)
);
```

### 2. เพิ่มข้อมูลทดสอบ

รัน SQL จากไฟล์ `setup_test_data.sql`:

```sql
-- Insert test roles
INSERT IGNORE INTO role (role_id, role_name) VALUES 
(1, 'Cashier'),
(2, 'Rider'),
(3, 'Manager'),
(4, 'Florist'),
(5, 'Executive');

-- Insert test branches
INSERT IGNORE INTO branch (branch_id, branch_name, location) VALUES 
(1, 'Main Branch', 'Bangkok');

-- Insert test employees
INSERT IGNORE INTO employee (employee_id, username, password_hash, role_id, branch_id, name, surname) VALUES 
(1, 'cashier1', 'password123', 1, 1, 'John', 'Doe'),
(2, 'rider1', 'password123', 2, 1, 'Jane', 'Smith'),
(3, 'manager1', 'password123', 3, 1, 'Bob', 'Johnson'),
(4, 'florist1', 'password123', 4, 1, 'Alice', 'Williams'),
(5, 'executive1', 'password123', 5, 1, 'Charlie', 'Brown');
```

### 3. ทดสอบการรัน

#### Backend (เปิด Terminal 1):
```bash
cd backend
npm run dev
```
ควรเห็น: `Backend running at http://localhost:3001`

#### Frontend (เปิด Terminal 2):
```bash
npm run dev
```
ควรเห็น: `Local: http://localhost:5173` หรือ `http://localhost:5174`

### 4. ทดสอบการ Login

เปิด browser ไปที่ `http://localhost:5173` (หรือ 5174) และทดลอง login ด้วยข้อมูล:

#### Cashier Login (เข้าสู่ระบบพนักงานขาย)
- URL: `http://localhost:5173/cashier/login`
- Username: `cashier1`
- Password: `password123`

#### Rider Login (เข้าสู่ระบบไรเดอร์)
- URL: `http://localhost:5173/rider/login`
- Username: `rider1`
- Password: `password123`

#### Manager Login (เข้าสู่ระบบผู้จัดการ)
- URL: `http://localhost:5173/manager/login`
- Username: `manager1`
- Password: `password123`

#### Florist Login (เข้าสู่ระบบพนักงานจัดดอกไม้)
- URL: `http://localhost:5173/florist/login`
- Username: `florist1`
- Password: `password123`

#### Executive Login (เข้าสู่ระบบผู้บริหาร)
- URL: `http://localhost:5173/executive/login`
- Username: `executive1`
- Password: `password123`

### 5. สิ่งที่ได้เปลี่ยนแปลง

#### Frontend (Login Pages)
✅ ทั้ง 5 หน้า login เปลี่ยนจาก email เป็น username
✅ เพิ่ม API call ไปยัง `/api/employees/login`
✅ เพิ่มการตรวจสอบ role_id จากฐานข้อมูล
✅ บันทึก user info ในLocalStorage เมื่อ login สำเร็จ

#### Backend
✅ Login endpoint `/api/employees/login` เชื่อมฐานข้อมูล
✅ ตรวจสอบ username และ password
✅ ส่งกลับ role_id พร้อม user info

### 6. หมายเหตุ

⚠️ ตอนนี้ password ยังเป็น **plain text** ในฐานข้อมูล (ยังไม่ hash)
- ควรใช้ bcrypt หรือ argon2 สำหรับการเข้ารหัสในอนาคต

### 7. Troubleshooting

**ถ้า error "เชื่อมต่อเซิร์ฟเวอร์ไม่ได้"**
- ตรวจสอบว่า backend รัน localhost:3001 หรือไม่
- ตรวจสอบ MySQL connection ใน `backend/db.js`

**ถ้า error "ไม่พบผู้ใช้"**
- เพิ่มข้อมูลทดสอบจากขั้นตอน 2

**ถ้า error "รหัสผ่านไม่ถูกต้อง"**
- ตรวจสอบให้แน่ใจว่า password ตรงกับฐานข้อมูล (เปิดต่อ)
