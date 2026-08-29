// Wraps an async controller so thrown errors are forwarded to the
// centralized error handler instead of crashing the process.
export default function asyncHandler(handler) {
  return function (req, res, next) {
    Promise.resolve(handler(req, res, next)).catch(next)
  }
}
