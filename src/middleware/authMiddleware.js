const jwt = require('jsonwebtoken');
const ApiResponse = require('../utils/apiResponse');

module.exports = (req, res, next) => {
    const authHeader = req.headers.authorization;

    // Check header exists & starts with Bearer
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return ApiResponse.error(
            res,
            'Authorization token required',401);
    }

    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return ApiResponse.error(
            res,
            'Invalid or expired auth token',
            401
        );
    }
};