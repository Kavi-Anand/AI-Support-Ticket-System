import express from 'express';
import cors from 'cors';
import morgan from 'morgan';

import errorHandler from './middleware/errorHandler.js';
import ticketRoutes from './routes/ticketRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';
import { supabase } from './config/db.js';
import logger from './utils/logger.js';

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Database & AI status endpoint
app.get('/api/status', async (req, res) => {
  let databaseStatus = 'Error Connecting';
  let aiStatus = 'Error Connecting';

  try {
    const { error } = await supabase.from('tickets').select('id').limit(1);
    if (!error) {
      databaseStatus = 'Supabase Connected';
    } else {
      logger.error(`Database connection status check failed: ${error.message}`);
    }
  } catch (error) {
    logger.error(`Database connection exception: ${error.message}`);
  }

  if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'your_gemini_api_key_here') {
    aiStatus = 'Gemini Connected';
  }

  res.json({
    databaseStatus,
    aiStatus
  });
});

// Mount Routes
app.use('/api/tickets', ticketRoutes);
app.use('/api/dashboard', dashboardRoutes);

// Catch-all 404
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    error: 'API Endpoint Not Found'
  });
});

// Error Handler Middleware
app.use(errorHandler);

export default app;
