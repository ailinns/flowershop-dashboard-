-- สร้าง table (ถ้ายังไม่มี)
CREATE TABLE IF NOT EXISTS role (
  role_id INT PRIMARY KEY,
  role_name VARCHAR(50) NOT NULL
);

CREATE TABLE IF NOT EXISTS branch (
  branch_id INT PRIMARY KEY AUTO_INCREMENT,
  branch_name VARCHAR(100) NOT NULL,
  location VARCHAR(100)
);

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

-- เพิ่มข้อมูล roles
INSERT IGNORE INTO role (role_id, role_name) VALUES 
(1, 'Cashier'),
(2, 'Manager'),
(3, 'Rider'),
(4, 'Florist'),
(5, 'Executive');

-- เพิ่มข้อมูล branches
INSERT IGNORE INTO branch (branch_id, branch_name, location) VALUES 
(1, 'Main Branch', 'Bangkok');

-- เพิ่มข้อมูล employees ทดสอบ (florist มี role_id = 2)
INSERT IGNORE INTO employee (employee_id, username, password_hash, role_id, branch_id, name, surname) VALUES 
(1, 'cashier1', 'password123', 1, 1, 'John', 'Doe'),
(2, 'florist1', 'password123', 2, 1, 'Alice', 'Williams'),
(3, 'rider1', 'password123', 3, 1, 'Jane', 'Smith'),
(4, 'manager1', 'password123', 4, 1, 'Bob', 'Johnson'),
(5, 'executive1', 'password123', 5, 1, 'Charlie', 'Brown');
