-- Insert test roles if not exists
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
