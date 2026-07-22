const app = require('./app');
const config = require('./config/env');
const { connectDatabase, closeDatabase } = require('./config/db');

let server = null;

/**
 * Initialize DB and launch Express server
 */
async function startServer() {
    try {
        // Connect to SQLite Database
        await connectDatabase();

        // Start listening
        server = app.listen(config.port, () => {
            console.log(`🚀 CareerAgent AI Backend Server running in [${config.nodeEnv}] mode on port ${config.port}`);
            console.log(`📡 Health Check endpoint: http://localhost:${config.port}/api/health`);
        });
    } catch (err) {
        console.error('💥 Failed to start server:', err);
        process.exit(1);
    }
}

/**
 * Graceful Shutdown Handler
 */
async function gracefulShutdown(signal) {
    console.log(`\n⚠️ ${signal} received. Shutting down gracefully...`);
    if (server) {
        server.close(async () => {
            console.log('🛑 HTTP Server closed.');
            await closeDatabase();
            process.exit(0);
        });
    } else {
        await closeDatabase();
        process.exit(0);
    }
}

process.on('SIGINT', () => gracefulShutdown('SIGINT'));
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));

startServer();
