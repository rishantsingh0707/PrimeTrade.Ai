import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import mongoose from 'mongoose';
import authRoute from './routes/authRoute.js';
import taskRoute from './routes/taskRoute.js';
import cors from 'cors';

// Initialize the app
const app = express();

// Middleware
app.use(express.json());

// Database connection
const mongoURI = process.env.mongodbURL
mongoose.connect(mongoURI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB connection error:', err));


// Routes

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));

app.get('/api/v1/', (req, res) => {
    res.send('Welcome to the backend API!');
});

app.use('/api/v1/users', authRoute);
app.use('/api/v1/tasks', taskRoute);


// Start the server 

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});