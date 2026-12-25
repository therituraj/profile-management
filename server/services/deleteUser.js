const LoginActivity = require('../models/loginActivityModel')
const ProfileVisit = require('../models/profileVisitModel')
const User = require('../models/userModel')
const { removeAvatar } = require('./avatarStorage')

// Deletes a user together with everything stored about them.
const deleteUser = async (user) => {
    await user.deleteOne()
    await Promise.all([
        LoginActivity.deleteMany({ user: user._id }),
        ProfileVisit.deleteMany({ $or: [{ profile: user._id }, { visitor: user._id }] }),
        User.updateMany({ savedProfiles: user._id }, { $pull: { savedProfiles: user._id } }),
        removeAvatar(user.avatar),
    ])
}

module.exports = deleteUser
