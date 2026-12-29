const AppError = require('../utils/AppError');

const errorHandler = (err, req, res, next) => {
    const statusCode = err instanceof AppError ? err.statusCode : (err.statusCode || 500);
    const message = err instanceof AppError || err.isOperational ? err.message : 'Internal Server Error';

    res.status(statusCode).json({
        success: false,
        statusCode,
        message,
        path: req.originalUrl
    });
};

module.exports = errorHandler;
