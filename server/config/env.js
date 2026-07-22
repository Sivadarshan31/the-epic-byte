const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const config = {
    port: process.env.PORT || 5000,
    nodeEnv: process.env.NODE_ENV || 'development',
    jwtSecret: process.env.JWT_SECRET || 'career_agent_default_secret_key_2026',
    jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
    dbFilePath: process.env.DB_FILE_PATH 
        ? path.resolve(__dirname, '..', process.env.DB_FILE_PATH)
        : path.resolve(__dirname, '../database/careeragent.db'),
    schemaFilePath: process.env.SCHEMA_FILE_PATH
        ? path.resolve(__dirname, '..', process.env.SCHEMA_FILE_PATH)
        : path.resolve(__dirname, '../database/schema.sql'),
    clientOrigin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
};

module.exports = config;
