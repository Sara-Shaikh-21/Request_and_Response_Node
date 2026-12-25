const logRequest = (req, res, next) => {
  console.log(`${req.method} ${req.originalUrl} ${new Date().toISOString()}`);
  next();
};

const addRequestId = (req, res, next) => {
  req.requestId = `${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  res.setHeader('X-Request-Id', req.requestId);
  next();
};

const notFound = (req, res) => {
  res.status(404).json({ error: 'Not Found', path: req.originalUrl });
};

const errorHandler = (err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
};

module.exports = { logRequest, addRequestId, notFound, errorHandler };
