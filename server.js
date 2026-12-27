require('dotenv').config();

const connectDB = require('./config/db');
const express = require('express');
const noteRoutes = require('./routes/noteRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware to read JSON data
app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.send('Notes and Task API is running!');
});

// Note routes
app.use('/api/notes', noteRoutes);

// Error handling middleware
app.use(errorHandler);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});