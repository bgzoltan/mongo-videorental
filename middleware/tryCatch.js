// * To avoid using try/catch block in all route handlers repeatedly
export default function tryCatchMiddleware(handler) {
  return async (req, res, next) => {
    try {
      await handler(req, res);
    } catch (err) {
      next(err);
    }
  };
}