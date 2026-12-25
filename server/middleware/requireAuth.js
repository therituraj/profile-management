const User = require('../models/userModel')
const ApiError = require('../utils/ApiError')
const asyncHandler = require('../utils/asyncHandler')
const { verifyToken } = require('../utils/token')

// Returns the logged-in user, or null when the token is missing or no longer valid.
const findUserFromRequest = async (req) => {
    const [scheme, token] = (req.headers.authorization || '').split(' ')
    if (scheme !== 'Bearer' || !token) return null

    let payload
    try {
        payload = verifyToken(token)
    } catch {
        return null
    }

    const user = await User.findById(payload._id)
    const isValid = user && !user.isBlocked && user.tokenVersion === payload.tokenVersion
    return isValid ? user : null
}

const requireAuth = asyncHandler(async (req, res, next) => {
    req.user = await findUserFromRequest(req)
    if (!req.user) throw new ApiError(401, 'Please log in to continue')
    next()
})

// For pages that anyone can open but that show more to the owner.
const optionalAuth = asyncHandler(async (req, res, next) => {
    req.user = await findUserFromRequest(req)
    next()
})

module.exports = { requireAuth, optionalAuth }
