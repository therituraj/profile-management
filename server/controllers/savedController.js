const User = require('../models/userModel')
const { VISIBLE_TO_OTHERS, findVisibleProfile, isSameUser } = require('../services/visibleProfiles')
const ApiError = require('../utils/ApiError')
const { toSummary } = require('../utils/userViews')

// Saved profiles that have become private or blocked are left out.
const listSaved = async (req, res) => {
    const users = await User
        .find({ ...VISIBLE_TO_OTHERS, _id: { $in: req.user.savedProfiles } })
        .sort({ name: 1, _id: 1 })

    res.json(users.map(toSummary))
}

const saveProfile = async (req, res) => {
    const profile = await findVisibleProfile(req.params.username, req.user)
    if (isSameUser(profile, req.user)) throw new ApiError(400, 'You cannot save your own profile')

    await User.updateOne({ _id: req.user._id }, { $addToSet: { savedProfiles: profile._id } })
    res.status(204).end()
}

const unsaveProfile = async (req, res) => {
    const profile = await User.findByUsername(req.params.username)
    if (profile) await User.updateOne({ _id: req.user._id }, { $pull: { savedProfiles: profile._id } })
    res.status(204).end()
}

module.exports = { listSaved, saveProfile, unsaveProfile }
