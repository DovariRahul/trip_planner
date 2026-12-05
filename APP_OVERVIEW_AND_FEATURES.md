# 🌍 TripGenius / Trip Planner App — Complete Technical & Feature Documentation

> **A modern, full-stack travel companion and smart itinerary planner built with React, Node.js, Express, MySQL, OpenStreetMap, and AI.**

---

## 📑 Table of Contents
1. [Application Overview](#-application-overview)
2. [Key Highlights & Architecture](#-key-highlights--architecture)
3. [Technology Stack](#-technology-stack)
4. [Project Directory Structure](#-project-directory-structure)
5. [Complete Feature Breakdown](#-complete-feature-breakdown)
   - [1. User Management & Profile System](#1-user-management--profile-system)
   - [2. Smart Budget Calculation Engine](#2-smart-budget-calculation-engine)
   - [3. Famous Places & Destination Explorer](#3-famous-places--destination-explorer)
   - [4. AI Travel Assistant Chatbot](#4-ai-travel-assistant-chatbot)
   - [5. Interactive Maps & Route Navigation](#5-interactive-maps--route-navigation)
   - [6. Travel Notebook & Trip Journal](#6-travel-notebook--trip-journal)
   - [7. Responsive Modern UI & Dynamic Elements](#7-responsive-modern-ui--dynamic-elements)
   - [8. Developer & Contact Support Modal](#8-developer--contact-support-modal)
6. [Backend API Endpoints](#-backend-api-endpoints)
7. [Database Schema & Architecture](#-database-schema--architecture)
8. [Offline Resilience & Fallback System](#-offline-resilience--fallback-system)
9. [Setup & Running Instructions](#-setup--running-instructions)

---

## 🌟 Application Overview

**TripGenius (Trip Planner)** is an all-in-one travel planning web application designed to take travelers seamlessly from inspiration to execution. It helps users budget accurately according to travel distance and style, discover curated and real-time tourist spots, connect with local tour guides, take travel notes, navigate directions on interactive maps, and receive personalized advice from an integrated AI assistant.

---

## 🏛️ Key Highlights & Architecture

- **Full-Stack Decoupled Architecture**: Fast Vite + React frontend communicating via REST APIs with an Express/Node.js backend.
- **Hybrid Online/Offline Resilience**: Built-in mock wrappers and client-side fallback engines ensure the application continues running even if the MySQL server or network is unavailable.
- **Live Geolocation & Real-World Reverse Geocoding**: Automatically detects current user city, district, and coordinates via the OpenStreetMap (Nominatim) API.
- **Smart Adaptive Budget Engine**: Automatically rebalances expenses across Transport, Accommodation, Activities, and Food based on distance, travel style (Budget/Standard/Luxury), and trip modes (Car/Bus/Train/Bike).
- **Curated Guides & Custom Spot Engine**: Hand-crafted attractions for key regions with verified local guide contacts, photos, and descriptions.

---

## 💻 Technology Stack

### Frontend
- **Library/Framework**: React 18.2 (Functional Components & Hooks)
- **Bundler & Dev Server**: Vite 5.0
- **Routing**: React Router DOM 6.20
- **HTTP Client**: Axios 1.6.2
- **Styling**: Vanilla CSS3 with custom variables, smooth transitions, glassmorphism, responsive grid layouts, and custom SVG icons.
- **External UI Integrations**:
  - OpenStreetMap / Nominatim API (Geocoding & Place Discovery)
  - Google Maps Embed API (Live Routes & GPS Location)
  - DiceBear Avatars API (Dynamic Vector User Avatars)
  - Stack AI Iframe Agent (Conversational AI Assistant)

### Backend
- **Runtime**: Node.js
- **Server Framework**: Express 4.x
- **Database Client**: `mysql2/promise` with auto-reconnect and connection pooling
- **Security & Config**: CORS middleware, `dotenv` environment variable management
- **Fallback Engine**: Custom database mock wrapper (`db.js`) with automatic in-memory mocking and query safety

### Database
- **Database Engine**: MySQL 8.x
- **Tables**: `users`, `trip_plans`, `itinerary_items`, `places`

---

## 📂 Project Directory Structure

```text
trip_planner/
├── client/                               # Frontend React Application
│   ├── public/                           # Static assets (icons, SVGs, favicon)
│   ├── src/
│   │   ├── components/
│   │   │   └── Chatbot.jsx               # AI Assistant & GPS widget
│   │   ├── pages/
│   │   │   └── Home.jsx                  # Main dashboard, modals, planner & explorer
│   │   ├── App.jsx                       # Root routing and application shell
│   │   ├── index.css                     # Global styles, variables, responsive design
│   │   └── main.jsx                      # React DOM render entry point
│   ├── index.html                        # HTML shell
│   ├── package.json                      # Client dependencies & scripts
│   └── vite.config.js                    # Vite configuration & proxy rules
│
├── server/                               # Backend Node.js Express API
│   ├── controllers/
│   │   ├── tripController.js             # Budget calculation & itinerary logic
│   │   └── userController.js             # User login, profiles, schema migration & sessions
│   ├── routes/
│   │   └── tripRoutes.js                 # API route declarations
│   ├── .env                              # Environment configurations (Port, DB credentials)
│   ├── db.js                             # MySQL connection pool + Mock fallback wrapper
│   ├── schema.sql                        # Initial database creation schema
│   ├── server.js                         # Express server bootstrap & error middleware
│   └── package.json                      # Server dependencies & scripts
│
├── APP_OVERVIEW_AND_FEATURES.md          # Complete application documentation
├── CRASH_FIXES_SUMMARY.md                # Summary of stability and bug fixes
├── README.md                             # Quickstart guide
└── package.json                          # Root runner with Concurrently
```

---

## 🚀 Complete Feature Breakdown

### 1. User Management & Profile System
- **Sign In & Account Creation**: Quick modal login using email and password.
- **Automatic Account Initialization**: First-time users are automatically assigned a personalized DiceBear avatar based on their name.
- **Custom Profile Picture Upload**: Users can click their avatar to upload any image file from their device. Images are converted to Base64 data URLs for immediate preview and cross-platform persistence.
- **Profile Customizer**: Edit Full Name, Age, Gender (Male / Female / Other), Email, and Password.
- **Session Expiration Logic**: Sessions automatically expire and clean up after 36 hours of inactivity to safeguard privacy.
- **Persistent LocalStorage State**: Stores user preferences and credentials for seamless page refreshes.

---

### 2. Smart Budget Calculation Engine
The application features a mathematical budget allocation engine that intelligently splits funds across **Transport**, **Accommodation**, **Activities**, and **Food**:
- **Distance-Aware Rules**:
  - Trips under **70 km** (day trips) allocate **100% of budget to Transport** (fuel/tickets) and omit overnight accommodation/food.
  - Long distance journeys (> **1,000 km**) increase transport share up to 40%.
- **Budget Threshold Rules**:
  - Minimum budget requirement (> ₹100) with clear warning banners for lower amounts.
  - Budgets ₹101–₹299 enforce a fixed ₹100 transport allocation with normalized remaining distribution.
  - Budgets ₹300–₹499 lock a ₹300 transport baseline.
- **Travel Style Preferences**:
  - **Budget Mode**: Prioritizes affordable travel and essential experiences.
  - **Standard Mode**: Balanced distribution across all categories.
  - **Luxury Mode**: Boosts accommodation and dining allocations (+10% each) with reduced activity overhead.
- **Trip Mode Modifiers**:
  - **Car (🚗)**: Standard fuel and toll distribution.
  - **Bus (🚌) & Train (🚆)**: Lowers transport expense (-10%) and shifts savings into fun activities (+5%) and dining (+5%).
  - **Bike (🚲)**: Ultra-low transport cost (-15%) with boosted dining allocation (+15%).
- **Category Inclusion Toggles**:
  - Toggle **Accommodation** on/off (e.g. staying with friends/family).
  - Toggle **Activities** on/off.
  - Ratios automatically normalize dynamically so 100% of the budget is utilized.
- **Visual Breakdown Bars**: Interactive color-coded progress bars displaying exact amounts allocated in INR (₹).

---

### 3. Famous Places & Destination Explorer
- **OpenStreetMap Integration**: Powered by Nominatim API with geocoded bounding-box search for tourist attractions, historic monuments, leisure spots, and natural landscapes.
- **Pre-Configured City Guides with Local Contacts**:
  - **Hyderabad**: Charminar, Golconda Fort, Ramoji Film City, Salar Jung Museum (with local guides Raju, Srinivas, Kishore, Venkat).
  - **Goa**: Baga Beach, Calangute Beach, Basilica of Bom Jesus, Dudhsagar Waterfalls (with local guides Anthony, Mario, John, Vikram).
  - **Mumbai**: Gateway of India, Marine Drive, Chhatrapati Shivaji Terminus (with local guides Amit, Rahul, Kunal).
  - **Ladakh**: Pangong Lake, Nubra Valley, Magnetic Hill, Khardung La, Tso Moriri, Leh Palace, Zanskar Valley (with local guides Dorje, Tenzin, Rigzin, Sonam, Jigme, Tashi, Norbu).
  - **Delhi**: Red Fort, Qutub Minar, Humayun's Tomb (with local guides Sanjay, Ramesh, Kamal).
  - **Kerala**: Munnar, Alleppey Backwaters, Thekkady (with local guides Thomas, Joseph, George).
  - **Andhra Pradesh**: Tirupati, Visakhapatnam (Vizag), Araku Valley, Vijayawada, Amaravati, Lepakshi, Srisailam (with local guides Krishna, Naidu, Rao, Prasad, Venkat, Ravi, Siva).
- **Direct Phone Dialing**: Click-to-call links for verified local guides.
- **Trip Selection Cart**: Add/remove places to your active trip with instant synchronization to the dashboard itinerary.

---

### 4. AI Travel Assistant Chatbot
- **Stack AI Integration**: Intelligent, natural-language travel assistant accessible from any page via a floating action widget.
- **"Where am I?" Live Geolocation**: One-click button that queries HTML5 Geolocation, performs reverse geocoding, and displays the user's current city/state directly inside the chat window.
- **Travel Insights**: Ask for packing recommendations, weather insights, local culinary advice, and day-by-day travel suggestions.

---

### 5. Interactive Maps & Route Navigation
- **Live Google Maps Embed**: Open modal to view current location coordinates.
- **Destination Route Finder**: Type in any destination to generate live turn-by-turn directions.
- **Multi-Modal Navigation Modes**:
  - 🚗 **Car Mode** (`driving`)
  - 🚌 **Bus/Train Mode** (`transit`)
  - 🚲 **Bicycle Mode** (`bicycling`) with one-click direct Google Maps deep-link
  - 🚶 **Walking Mode** (`walking`)

---

### 6. Travel Notebook & Trip Journal
- **Dual-Pane Interface**: Left sidebar lists all saved notes; right pane serves as the editor and viewer.
- **Markdown & Text Editor**: Create budgets, packing lists, checklist items, and diary notes.
- **Auto-Title Generation**: The first line typed automatically becomes the note title.
- **Live Preview & Edit Toggle**: Switch between clean read-only preview and editing mode.
- **Instant Local Storage Sync**: Real-time persistent storage in the user's browser with visual "✓ Saved" feedback.

---

### 7. Responsive Modern UI & Dynamic Elements
- **Time-Aware Greeting**: Dynamic header welcoming users based on time of day (Morning, Afternoon, Evening).
- **Auto-Detected Location Badge**: Shows the user's current detected region in the dashboard header.
- **10-Second Rotating Hero Banner**: Cycling inspirational quotes and travel slogans.
- **Collapsible Sidebar & Mobile Hamburger Menu**: Seamlessly works on desktop, tablets, and mobile screens.
- **Glassmorphism & Micro-animations**: Subtle scale on hover, spinner loading states, and custom pill-shaped cards.

---

### 8. Developer & Contact Support Modal
- **Floating `</>` Button**: Dedicated developer contact button at the bottom-left of the interface.
- **Interactive Contact Card**: Displays developer information (**Dovari Rahul**) with direct mail link (`rahuldovari90@gmail.com`) pre-filling the inquiry subject and body.

---

## 🔌 Backend API Endpoints

| Method | Endpoint | Description | Request Body / Query Params |
|---|---|---|---|
| `POST` | `/api/budget-calculation` | Calculates budget breakdown across categories | `{ totalBudget, distance, travelStyle, includeAccommodation, includeActivities }` |
| `POST` | `/api/trip-plan` | Saves a new trip plan to the database | `{ userId, destination, startDate, endDate, budget }` |
| `GET` | `/api/itinerary` | Returns suggested places based on budget | `?budget=...&includeAccommodation=...&includeActivities=...` |
| `POST` | `/api/user-profile` | Creates or updates user profile & avatar | `{ name, email, avatar, gender, age, password }` |
| `GET` | `/api/user-profile` | Retrieves user profile by email | `?email=user@example.com` |
| `GET` | `/` | API Health check endpoint | None |

---

## 🗄️ Database Schema & Architecture

```sql
CREATE DATABASE IF NOT EXISTS trip_planner;
USE trip_planner;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  avatar LONGTEXT,
  gender VARCHAR(50),
  age INT,
  last_active TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Trip Plans Table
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

-- Itinerary Items Table
CREATE TABLE IF NOT EXISTS itinerary_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  trip_id INT,
  type ENUM('accommodation', 'activity', 'food', 'transport'),
  name VARCHAR(255),
  cost DECIMAL(10, 2),
  date DATE,
  FOREIGN KEY (trip_id) REFERENCES trip_plans(id)
);

-- Places Table
CREATE TABLE IF NOT EXISTS places (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  type ENUM('accommodation', 'activity') NOT NULL,
  cost_level DECIMAL(10, 2),
  description TEXT,
  location VARCHAR(255)
);
```

---

## 🛡️ Offline Resilience & Fallback System

1. **Database Fallback Wrapper (`server/db.js`)**: If MySQL is unreachable, queries are intercepted by the mock wrapper, returning pre-structured mock responses instead of throwing unhandled exceptions.
2. **Client-Side Fallback Engine (`client/src/pages/Home.jsx`)**: If the backend API fails to respond, the frontend automatically activates an internal replica of the budget calculation engine and itinerary generator.
3. **Mock User Session**: If the database fails during login or profile updates, the app creates a temporary guest session marked `is_offline_mock: true` to prevent user interruption.
4. **Base64 Local Image Handling**: Profile avatars uploaded by users are converted to Base64, guaranteeing they render with or without an active cloud file storage provider.

---

## ⚙️ Setup & Running Instructions

### 1. Prerequisites
- **Node.js** (v16 or higher)
- **npm** (v8 or higher)
- **MySQL Server** (Optional — offline mock mode works without MySQL)

### 2. Environment Variables Setup
Create `server/.env`:
```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=trip_planner
DB_PORT=3306
```

### 3. Running the Entire Application
From the root directory:
```bash
# Run both Server (port 5000) and Client (port 5173) concurrently:
npm run dev
```

Or run individually:
```bash
# Terminal 1 - Backend Server
cd server
npm run dev

# Terminal 2 - Frontend Client
cd client
npm run dev
```

Open your browser at `http://localhost:5173`.
