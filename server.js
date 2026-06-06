import dotenv from 'dotenv';
import express from 'express';
import morgan from 'morgan';

import databaseConnection from './config/database.config.js';
import categoryRoutes from './routes/category.routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;
const globalPrefix = '/api/v1';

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

app.use(`${globalPrefix}/categories`, categoryRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});