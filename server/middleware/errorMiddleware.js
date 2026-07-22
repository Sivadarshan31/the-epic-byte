const { errorResponse } = require('../utils/apiResponse');

/**
 * 404 Not Found Middleware
 */
function notFoundHandler(req, res, next) {
    return errorResponse(res, 404, `Cannot ${req.method} ${req.originalUrl} - Endpoint not found`);
}

/**
 * Centralized Error Handling Middleware
 */
function errorHandler(err, req, res, next) {
    console.error('💥 Centralized Error Handler:', err);

    const statusCode = err.statusCode || err.status || 500;
    const message = err.message || 'Internal Server Error';

    return errorResponse(res, statusCode, message, process.env.NODE_ENV === 'development' ? err.stack : null);
}

module.exports = {
    notFoundHandler,
    errorHandler
};
