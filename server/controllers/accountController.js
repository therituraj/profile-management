const LoginActivity = require('../models/loginActivityModel')
const ProfileVisit = require('../models/profileVisitModel')
const User = require('../models/userModel')
const { removeAvatar, saveAvatar } = require('../services/avatarStorage')
const deleteUser = require('../services/deleteUser')
const ApiError = require('../utils/ApiError')
const { countPages, getPagination } = require('../utils/pagination')
const { hashPassword, isPasswordCorrect } = require('../utils/password')
const getProfileCompletion = require('../utils/profileCompletion')
const { createSession } = require('../utils/token')
const { toOwnProfile } = require('../utils/userViews')

const ACTIVITY_PAGE_SIZE = 10
const DASHBOARD_LOGIN_COUNT = 5

// Anything else in the request, such as "role", is ignored.
const EDITABLE_FIELDS = [
    'name', 'username', 'bio', 'phone', 'location', 'dateOfBirth', 'gender', 'occupation',
    'skills', 'education', 'experience', 'projects', 'socialLinks', 'coverColor',
    'openToWork', 'isPublic',
]

const toActivityRow = ({ _id, device, ip, createdAt }) => ({ id: _id, device, ip, createdAt })

const findRecentLogins = (user) => LoginActivity.find({ user: user._id }).sort({ createdAt: -1 })

const confirmPassword = async (user, password) => {
    const { password: hash } = await User.findById(user._id).select('+password')
    if (!(await isPasswordCorrect(password, hash))) throw new ApiError(400, 'Current password is incorrect')
}

const getProfile = async (req, res) => {
    res.json(toOwnProfile(req.user))
}

const updateProfile = async (req, res) => {
    const { user, body } = req

    EDITABLE_FIELDS
        .filter((field) => body[field] !== undefined)
        .forEach((field) => user.set(field, body[field]))

    if (user.isModified('username')) {
        const owner = await User.findByUsername(user.username)
        if (owner && !owner._id.equals(user._id)) throw new ApiError(409, 'This username is already in use')
    }

    // Accounts created before these rules existed can still be edited.
    await user.save({ validateModifiedOnly: true })
    res.json(toOwnProfile(user))
}

const replaceAvatar = async (user, avatar) => {
    const previousAvatar = user.avatar
    user.avatar = avatar
    await user.save({ validateModifiedOnly: true })
    await removeAvatar(previousAvatar)
}

const updateAvatar = async (req, res) => {
    if (!req.file) throw new ApiError(400, 'Choose a picture to upload')

    await replaceAvatar(req.user, await saveAvatar(req.file.buffer))
    res.json(toOwnProfile(req.user))
}

const deleteAvatar = async (req, res) => {
    await replaceAvatar(req.user, '')
    res.json(toOwnProfile(req.user))
}

// Logs out all other devices and returns a new session for this one.
const changePassword = async (req, res) => {
    const { user, body } = req
    await confirmPassword(user, body.currentPassword)

    user.password = await hashPassword(body.newPassword)
    user.tokenVersion += 1
    await user.save({ validateModifiedOnly: true })

    res.json(createSession(user, Boolean(body.rememberMe)))
}

const deleteAccount = async (req, res) => {
    await confirmPassword(req.user, req.body.password)
    await deleteUser(req.user)
    res.status(204).end()
}

const getDashboard = async (req, res) => {
    const [logins, viewerCount] = await Promise.all([
        findRecentLogins(req.user).limit(DASHBOARD_LOGIN_COUNT),
        ProfileVisit.countDocuments({ profile: req.user._id }),
    ])

    res.json({
        profile: toOwnProfile(req.user),
        viewerCount,
        savedCount: req.user.savedProfiles.length,
        completion: getProfileCompletion(req.user),
        recentLogins: logins.map(toActivityRow),
    })
}

const getLoginActivity = async (req, res) => {
    const { page, pageSize, skip } = getPagination(req.query, ACTIVITY_PAGE_SIZE)
    const [logins, total] = await Promise.all([
        findRecentLogins(req.user).skip(skip).limit(pageSize),
        LoginActivity.countDocuments({ user: req.user._id }),
    ])

    res.json({ items: logins.map(toActivityRow), page, totalPages: countPages(total, pageSize) })
}

module.exports = {
    getProfile,
    updateProfile,
    updateAvatar,
    deleteAvatar,
    changePassword,
    deleteAccount,
    getDashboard,
    getLoginActivity,
}
