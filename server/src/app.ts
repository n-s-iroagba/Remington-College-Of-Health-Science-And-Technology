import express from 'express';
import cors from 'cors';
import passport from 'passport';
import apiRoutes from './routes';
import { errorHandler } from './middlewares/errorHandler';

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(passport.initialize());

// Setup a healthcheck route
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    data: {
      message: 'Server is running normally'
    },
    meta: {
      timestamp: new Date().toISOString(),
      version: '1.0'
    }
  });
});

// API Routes
app.use('/api/v1', apiRoutes);

// Error Handling Middleware
app.use(errorHandler);

export { app };
