import dotenv from 'dotenv';
import express from 'express';
import morgan from 'morgan';

import databaseConnection from './config/database.config.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

// Database
databaseConnection();

// Middlewares
app.use(express.json());

if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

// Routes
app.get('/', (req, res) => {
  res.send('Hello, World!');
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});