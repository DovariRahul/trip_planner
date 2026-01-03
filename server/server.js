require("dotenv").config();
const fs = require('fs');

fs.writeFileSync('c:/trip_planner/server/startup_debug.txt', 'Server script started executing...\n');
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const tripRoutes = require('./routes/tripRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
    console.log(`\n[${new Date().toISOString()}] ${req.method} ${req.url}`);
    if (req.method !== 'GET') {
        console.log('Body:', JSON.stringify(req.body, null, 2));
    }
    next();
});

// Routes
app.use('/api', tripRoutes);

app.get('/', (req, res) => {
    res.send('Trip Planner API is running');
});

// Global Error Handler (must have 4 parameters for Express to recognize it)
app.use((err, req, res, next) => {
    console.error("\n==== UNHANDLED SERVER ERROR ====");
    console.error("URL:", req.method, req.url);
    console.error("Error Message:", err.message);
    console.error("Error Stack:", err.stack);
    console.error("================================\n");

    // Only send response if not already sent
    if (!res.headersSent) {
        res.status(500).json({
            error: 'Internal Server Error',
            message: err.message,
            details: process.env.NODE_ENV === 'development' ? err.stack : undefined
        });
    }
});

app.listen(PORT,'0.0.0.0', () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`CORS enabled for: http://localhost:5173`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});
