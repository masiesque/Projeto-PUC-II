export function errorHandler(err, req, res, next) {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({
    error: {
      message: err.message || 'Erro interno do servidor',
      details: err.details || undefined
    }
  });
}
