const sendErrorForDev = (err, res) => {
  return res.status(err.statusCode).json({
    status: err.status,
    error: err,
    message: err.message,
    stack: err.stack,
  });
};

const sendErrorForProd = (err, res) => {
  return res.status(err.statusCode).json({
    status: err.status,
    message: err.message,
  });
};

const globalError = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  // Invalid MongoDB ObjectId
  if (err.name === 'CastError') {
    err.statusCode = 400;
    err.status = 'fail';
    err.message = `Invalid ID: ${err.value}`;
  }

  // Mongoose Validation Error
  if (err.name === 'ValidationError') {
    err.statusCode = 400;
    err.status = 'fail';
    err.message = Object.values(err.errors)
      .map((error) => error.message)
      .join(', ');
  }

  // Duplicate Key Error
  if (err.code === 11000) {
    err.statusCode = 409;
    err.status = 'fail';
    err.message = 'Duplicate value entered';
  }

  if (process.env.NODE_ENV === 'development') {
    return sendErrorForDev(err, res);
  }

  return sendErrorForProd(err, res);
};

export default globalError;
