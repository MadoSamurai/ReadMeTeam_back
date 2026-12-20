import express from 'express';
import cors from 'cors';
import { errors } from 'celebrate';
import { logger } from './middleware/logger.js';
import dotenv from 'dotenv';
import { connectMongoDB } from './db/connectMongoDB.js';
import { errorHandler } from './middleware/errorHandler.js';
import { notFoundHandler } from './middleware/notFoundHandler.js';
import cookieParser from 'cookie-parser';

import helmet from 'helmet';
import articlesRouters from './routes/articlesRoutes.js';
import authRouters from './routes/authRoutes.js';
import usersRouters from './routes/usersRoutes.js';

dotenv.config();

const app = express();

app.use(cors({ origin: true, credentials: true }));
app.use(helmet());
app.use(cookieParser());
app.use(express.json());
app.use(logger);

// routes
app.use('/api/articles', articlesRouters);
app.use('/api/auth', authRouters);
app.use('/api/users', usersRouters);

app.use(notFoundHandler);
app.use(errors());
app.use(errorHandler);

await connectMongoDB();

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
