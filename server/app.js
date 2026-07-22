const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const config = require('./config/env');
const apiRoutes = require('./routes/index');
const { notFoundHandler, errorHandler } = require('./middleware/errorMiddleware');

const app = express();

// 1. Security HTTP Headers
app.use(helmet());

// 2. Cross-Origin Resource Sharing
app.use(cors({
    origin: config.clientOrigin,
    credentials: true
}));

// 3. HTTP Request Logging
if (config.nodeEnv === 'development') {
    app.use(morgan('dev'));
} else {
    app.use(morgan('combined'));
}

// 4. Body Parsing Middlewares
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// 5. Mount Central API Router
app.use('/api', apiRoutes);

// 6. 404 Route Handler
app.use(notFoundHandler);

// 7. Global Centralized Error Handling Middleware
app.use(errorHandler);

module.exports = app;
