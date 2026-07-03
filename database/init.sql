-- ============================================
-- 飯店訂房管理系統 - 資料庫初始化腳本
-- ============================================

-- 建立資料庫
CREATE DATABASE IF NOT EXISTS hotel_booking
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE hotel_booking;

-- ============================================
-- 1. 使用者表 (users)
-- ============================================
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE COMMENT '帳號',
  password_hash VARCHAR(255) NOT NULL COMMENT '密碼雜湊值',
  name VARCHAR(100) NOT NULL COMMENT '使用者姓名',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '建立時間'
) COMMENT='使用者帳號表';

-- ============================================
-- 2. 房間表 (rooms)
-- ============================================
CREATE TABLE IF NOT EXISTS rooms (
  id INT AUTO_INCREMENT PRIMARY KEY,
  room_number VARCHAR(10) NOT NULL UNIQUE COMMENT '房號',
  room_type VARCHAR(50) NOT NULL COMMENT '房型 (single/double/deluxe/suite)',
  price DECIMAL(10, 2) NOT NULL COMMENT '每晚價格',
  status ENUM('available', 'maintenance') DEFAULT 'available' COMMENT '房間狀態',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '建立時間'
) COMMENT='房間表';

-- ============================================
-- 3. 訂房記錄表 (bookings)
-- ============================================
CREATE TABLE IF NOT EXISTS bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL COMMENT '訂房者 (關聯 users.id)',
  room_id INT NOT NULL COMMENT '房間 (關聯 rooms.id)',
  guest_name VARCHAR(100) NOT NULL COMMENT '入住旅客姓名',
  check_in_date DATE NOT NULL COMMENT '入住日期',
  check_out_date DATE NOT NULL COMMENT '退房日期',
  amount DECIMAL(10, 2) NOT NULL COMMENT '訂房總金額',
  status ENUM('confirmed', 'cancelled') DEFAULT 'confirmed' COMMENT '訂單狀態',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '建立時間',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新時間',
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (room_id) REFERENCES rooms(id)
) COMMENT='訂房記錄表';

-- ============================================
-- 種子資料 - 預設房間
-- ============================================
INSERT INTO rooms (room_number, room_type, price, status) VALUES
  ('101', 'single',  1500.00, 'available'),
  ('102', 'single',  1500.00, 'available'),
  ('201', 'double',  2500.00, 'available'),
  ('202', 'double',  2500.00, 'available'),
  ('301', 'deluxe',  4000.00, 'available'),
  ('302', 'deluxe',  4000.00, 'available'),
  ('401', 'suite',   6500.00, 'available'),
  ('402', 'suite',   6500.00, 'maintenance');
