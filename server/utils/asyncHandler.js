// Express 4 does not catch rejected promises, so forward them to the error handler.
const asyncHandler = (handler) => (req, res, next) => {
    Promise.resolve(handler(req, res, next)).catch(next)
}

module.exports = asyncHandler
