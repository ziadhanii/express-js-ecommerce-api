import dotenv from 'dotenv';
import express from 'express';
import morgan from 'morgan';

import dbConnection from './config/database.config.js';
import globalError from "./middlewares/error.middleware.js";
import ApiError from "./utils/api.error.js";
import categoryRoutes from './routes/category.routes.js';
import subCategoryRoutes from "./routes/subCategory.routes.js";
import brandRoutes from "./routes/brand.route.js";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;
const globalPrefix = '/api/v1';

await dbConnection();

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
app.use(`${globalPrefix}/subcategories`, subCategoryRoutes);
app.use(`${globalPrefix}/brands`, brandRoutes);


app.use((req, res, next) => {
  next(new ApiError(`Can't find this route: ${req.originalUrl}`, 404));
});

app.use(globalError);


const server = app.listen(PORT, () => {
  console.log(`App running on http://localhost:${PORT}`);
  console.log(process.env.NODE_ENV);
});
process.on('unhandledRejection', (err) => {
  console.error(`UnhandledRejection Errors: ${err.name} | ${err.message}`);
  server.close(() => {
    console.error(`Shutting down....`);
    process.exit(1);
  });
});