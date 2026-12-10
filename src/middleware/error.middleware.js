export const errorHandler = (err, req, res, next) => {
  console.log(err);

  if (res.headerSent) {
    return next(err);
  }

  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    sucess: false,
    message: statusCode === 500 ? "Internal server error" : err.message,
  });
};
