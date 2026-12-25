const User = require('../models/userModel')
const ApiError = require('../utils/ApiError')

// "$ne" also matches older accounts that do not have these fields yet.
const VISIBLE_TO_OTHERS = { isPublic: { $ne: false }, isBlocked: { $ne: true } }

const isSameUser = (user, otherUser) => Boolean(user && otherUser && user._id.equals(otherUser._id))

// `viewer` is the logged-in user, or null for guests.
const findVisibleProfile = async (username, viewer) => {
    const user = await User.findByUsername(username)
    const isVisible = user && !user.isBlocked && (user.isPublic || isSameUser(user, viewer))

    // Private and missing profiles look the same, so usernames cannot be probed here.
    if (!isVisible) throw new ApiError(404, 'This profile does not exist or is private')
    return user
}

module.exports = { VISIBLE_TO_OTHERS, findVisibleProfile, isSameUser }
