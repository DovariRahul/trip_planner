CREATE DATABASE IF NOT EXISTS trip_planner;
USE trip_planner;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS trip_plans (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  destination VARCHAR(255),
  start_date DATE,
  end_date DATE,
  budget DECIMAL(10, 2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS itinerary_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  trip_id INT,
  type ENUM('accommodation', 'activity', 'food', 'transport'),
  name VARCHAR(255),
  cost DECIMAL(10, 2),
  date DATE,
  FOREIGN KEY (trip_id) REFERENCES trip_plans(id)
);

CREATE TABLE IF NOT EXISTS places (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  type ENUM('accommodation', 'activity') NOT NULL,
  cost_level DECIMAL(10, 2), -- Approx cost per night or per activity
  description TEXT,
  location VARCHAR(255)
);
