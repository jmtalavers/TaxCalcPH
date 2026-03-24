-- Database: tax_calculator_db
CREATE DATABASE IF NOT EXISTS tax_calculator_db;
USE tax_calculator_db;

-- Table: users
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    uid VARCHAR(255) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255), -- For local auth
    role ENUM('admin', 'user') DEFAULT 'user',
    displayName VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: blogPosts
CREATE TABLE IF NOT EXISTS blogPosts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    excerpt TEXT,
    content LONGTEXT,
    category VARCHAR(50),
    image VARCHAR(255),
    date DATE,
    author VARCHAR(100),
    isFeatured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: lguRates
CREATE TABLE IF NOT EXISTS lguRates (
    id INT AUTO_INCREMENT PRIMARY KEY,
    type VARCHAR(100) NOT NULL,
    basic VARCHAR(20),
    sef VARCHAR(20),
    total VARCHAR(20),
    examples TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: locations
CREATE TABLE IF NOT EXISTS locations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    rate DECIMAL(5, 2) NOT NULL,
    type ENUM('City', 'Province') NOT NULL,
    assessmentLevels JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Default Admin (password: admin123)
-- Note: In a real app, you'd use a hashed password.
-- This is just for initial setup.
INSERT INTO users (uid, email, password, role, displayName) 
VALUES ('admin-local', 'jmtalavers@gmail.com', '$2a$10$xVp8Ym.Ym.Ym.Ym.Ym.Ym.Ym.Ym.Ym.Ym.Ym.Ym.Ym.Ym.Ym.Ym.', 'admin', 'Admin')
ON DUPLICATE KEY UPDATE role='admin';
