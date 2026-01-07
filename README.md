# Trip Planner App

A personalized travel experience app featuring a chatbot, budget calculation, and itinerary suggestions.

## Prerequisites

- Node.js
- MySQL Server

## Setup

1. **Database Setup**
   - Make sure your MySQL server is running.
   - Run the schema script `server/schema.sql` to create the database and tables.
   - Update `server/.env` with your MySQL credentials.

2. **Server Setup**
   ```bash
   cd server
   npm install
   npm start
   ```
   The server will run on `http://localhost:5000`.

3. **Client Setup**
   ```bash
   cd client
   npm install
   npm run dev
   ```
   The client will run on `http://localhost:5173` (or similar).

## Features

- **Trip Planning**: Input your budget and preferences.
- **Budget Calculation**: Automatic allocation of budget.
- **Chatbot**: AI assistance for your trip (requires Stack AI API key).
"# trip_planner" 
