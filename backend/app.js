require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./connection');

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// database
connectDB();

// routes
const todoRoutes = require('./routes/todoRoute');
app.use('/api', todoRoutes);
const userRoutes = require('./routes/userRoute');
app.use('/api', userRoutes);

// health check
app.get('/', (req, res) => {
  res.send('Backend is running');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
