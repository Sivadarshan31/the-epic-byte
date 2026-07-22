const { verifyToken } = require('../utils/jwtUtil');
const { errorResponse } = require('../utils/apiResponse');

/**
 * Middleware to authenticate requests via JWT Bearer Token
 */
function authenticateJWT(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return errorResponse(res, 401, 'Unauthorized: Access token missing or invalid format');
    }

    const token = authHeader.split(' ')[1];

    try {
        const decodedPayload = verifyToken(token);
        req.user = decodedPayload;
        next();
    } catch (err) {
        if (err.name === 'TokenExpiredError') {
            return errorResponse(res, 401, 'Unauthorized: Token has expired');
        }
        return errorResponse(res, 401, 'Unauthorized: Invalid or corrupted token');
    }
}

/**
 * Middleware to restrict route access by role
 * @param  {...string} roles Allowed roles (e.g., 'admin', 'student')
 */
function authorizeRoles(...roles) {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return errorResponse(res, 403, 'Forbidden: Insufficient privileges');
        }
        next();
    };
}

module.exports = {
    authenticateJWT,
    authorizeRoles
};
