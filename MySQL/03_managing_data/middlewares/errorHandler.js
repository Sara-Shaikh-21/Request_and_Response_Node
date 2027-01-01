const AppError = require('../utils/AppError');

const errorHandler = (err, req, res, next) => {
  let statusCode = err instanceof AppError ? err.statusCode : (err.statusCode || 500);
  let message = err instanceof AppError || err.isOperational ? err.message : 'Internal Server Error';

  if (err.code === 'ER_DUP_ENTRY') {
    statusCode = 409;
    message = 'Email already exists';
  }

  res.status(statusCode).json({
    success: false,
    statusCode,
    message,
    path: req.originalUrl
  });
};

module.exports = errorHandler;
