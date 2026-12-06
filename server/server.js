const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const express = require('express');
const cors = require('cors');
const tripRoutes = require('./routes/tripRoutes');

const app = express();
const PORT = Number(process.env.PORT) || 4000;

const allowedOrigins = [
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    process.env.CLIENT_URL,
    process.env.RENDER_EXTERNAL_URL
].filter(Boolean);

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin) || origin.endsWith('.onrender.com')) {
            return callback(null, true);
        }
        return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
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
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok', port: PORT });
});

app.use('/api', tripRoutes);

const clientDistPath = path.join(__dirname, '..', 'client', 'dist');
const clientIndexPath = path.join(clientDistPath, 'index.html');

if (fs.existsSync(clientIndexPath)) {
    app.use(express.static(clientDistPath));
    app.get('*', (req, res, next) => {
        if (req.path.startsWith('/api')) {
            return next();
        }
        res.sendFile(clientIndexPath);
    });
} else {
    app.get('/', (req, res) => {
        res.send('Trip Planner API is running');
    });
}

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

const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on http://0.0.0.0:${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});

server.on('error', (err) => {
    console.error(`Failed to bind server on port ${PORT}:`, err.message);
    process.exit(1);
});
