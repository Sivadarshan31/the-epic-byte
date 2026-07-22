const db = require('../config/db');
const { successResponse, errorResponse } = require('../utils/apiResponse');

/**
 * Health check controller testing server & database connectivity
 * GET /api/health
 */
async function getHealthStatus(req, res) {
    try {
        // Run a lightweight query to verify SQLite connection
        await db.get('SELECT 1');

        const healthData = {
            status: 'UP',
            service: 'CareerAgent AI Backend API',
            environment: process.env.NODE_ENV || 'development',
            timestamp: new Date().toISOString(),
            uptime: `${Math.floor(process.uptime())} seconds`,
            database: {
                connected: true,
                type: 'SQLite3'
            },
            memoryUsage: {
                rss: `${Math.round(process.memoryUsage().rss / 1024 / 1024)} MB`,
                heapUsed: `${Math.round(process.memoryUsage().heapUsed / 1024 / 1024)} MB`
            }
        };

        return successResponse(res, 200, 'CareerAgent AI API service is healthy', healthData);
    } catch (err) {
        return errorResponse(res, 500, 'Health check failed - Database unresponsive', err);
    }
}

module.exports = {
    getHealthStatus
};
