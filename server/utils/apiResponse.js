/**
 * Standardized Success Response Helper
 */
function successResponse(res, statusCode = 200, message = 'Success', data = null) {
    return res.status(statusCode).json({
        success: true,
        message,
        data,
        timestamp: new Date().toISOString()
    });
}

/**
 * Standardized Error Response Helper
 */
function errorResponse(res, statusCode = 500, message = 'Internal Server Error', error = null) {
    const response = {
        success: false,
        message,
        timestamp: new Date().toISOString()
    };

    if (error) {
        response.error = typeof error === 'string' ? error : (error.message || error);
    }

    return res.status(statusCode).json(response);
}

module.exports = {
    successResponse,
    errorResponse
};
