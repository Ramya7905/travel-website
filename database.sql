-- Create database
CREATE DATABASE IF NOT EXISTS travel_db;
USE travel_db;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Packages table
CREATE TABLE IF NOT EXISTS packages (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    duration VARCHAR(50),
    location VARCHAR(100),
    image VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Bookings table
CREATE TABLE IF NOT EXISTS bookings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    package_id INT NOT NULL,
    booking_date DATE NOT NULL,
    travelers INT DEFAULT 1,
    total_price DECIMAL(10,2),
    status VARCHAR(50) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (package_id) REFERENCES packages(id) ON DELETE CASCADE
);

-- Sample data (optional)
INSERT INTO packages (title, description, price, duration, location, image) VALUES
('Goa Beach Paradise', 'Enjoy the beautiful beaches of Goa', 15000.00, '3 Nights/4 Days', 'Goa', 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2'),
('Manali Winter Special', 'Experience snow in Manali', 25000.00, '4 Nights/5 Days', 'Manali', 'https://images.unsplash.com/photo-1626621341517-bf864e3e1b0a'),
('Kerala Backwaters', 'Houseboat experience in Kerala', 20000.00, '3 Nights/4 Days', 'Kerala', 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944');