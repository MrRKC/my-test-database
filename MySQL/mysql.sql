--Code สร้างฐานข้อมูลใน phpmyadmin

-- สร้างฐานข้อมูล
CREATE DATABASE new_it_equipments_db;
USE new_it_equipments_db;

-- ตารางพนักงาน
CREATE TABLE employees (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    department VARCHAR(100),
    email VARCHAR(100)
);

-- ตารางประเภทอุปกรณ์
CREATE TABLE device_types (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL
);

-- ใส่ข้อมูลประเภทอุปกรณ์ล่วงหน้า
INSERT INTO device_types (name) VALUES ('CPU Case'), ('Monitor'), ('UPS'), ('Notebook');

-- ตารางอุปกรณ์
CREATE TABLE devices (
    id INT AUTO_INCREMENT PRIMARY KEY,
    device_type_id INT NOT NULL,
    serial_number VARCHAR(100) UNIQUE NOT NULL,
    model VARCHAR(100),
    status ENUM('available', 'assigned', 'maintenance') DEFAULT 'available',
    FOREIGN KEY (device_type_id) REFERENCES device_types(id)
);