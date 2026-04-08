const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection optimized for Serverless
const connectDB = async () => {
    if (mongoose.connections[0].readyState) {
        return;
    }
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce', {
            serverSelectionTimeoutMS: 5000 // Don't hang for 30s if IP is blocked
        });
        console.log('MongoDB Connected in Serverless');
    } catch (err) {
        console.error('MongoDB Connection Error:', err);
    }
};

// Force connection before handling API requests
app.use(async (req, res, next) => {
    try {
        await connectDB();
        if (mongoose.connection.readyState !== 1) {
            throw new Error("Cannot connect to MongoDB");
        }
        next();
    } catch (error) {
        res.status(500).json({ message: "Database connection failed. Please check MongoDB IP whitelist settings." });
    }
});

// Serve static frontend files
app.use(express.static(path.join(__dirname, '../frontend')));

// Routes
// TODO: Import and use routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/reviews', require('./routes/reviewRoutes'));
app.use('/api/summary', require('./routes/aiRoutes'));

// Fallback for frontend routing (if any) or missing paths -> will just serve index.html for simplicity
app.use((req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Database connection block successfully relocated above routes

module.exports = app;

if (process.env.NODE_ENV !== 'production' && require.main === module) {
    const PORT = process.env.PORT || 5002;
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}
