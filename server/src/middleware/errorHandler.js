export function notFoundHandler(_req, res) {
  res.status(404).json({ message: 'Requested API endpoint not found.' });
}

export function errorHandler(err, _req, res, _next) {
  const statusCode = err.statusCode || (err.name === 'MulterError' ? 400 : 500);
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    console.error('[Server Error]', err);
  }

  res.status(statusCode).json({
    message:
      statusCode === 500 && isProd
        ? 'An internal server error occurred.'
        : err.message || 'Request failed.',
  });
}
