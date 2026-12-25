const ApiError = require('../utils/ApiError')
const { ROLES } = require('../config/constants')

// Must run after requireAuth.
const requireAdmin = (req, res, next) => {
    if (req.user.role !== ROLES.ADMIN) return next(new ApiError(403, 'Only admins can do this'))
    next()
}

module.exports = requireAdmin
