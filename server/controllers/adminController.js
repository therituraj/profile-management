const mongoose = require('mongoose')
const { ROLES } = require('../config/constants')
const User = require('../models/userModel')
const deleteUserAndData = require('../services/deleteUser')
const ApiError = require('../utils/ApiError')
const { countPages, getPagination } = require('../utils/pagination')
const { hashPassword } = require('../utils/password')
const { buildSearchFilter } = require('../utils/search')
const { toAdminRow } = require('../utils/userViews')

const PAGE_SIZE = 10
const SEARCH_FIELDS = ['name', 'username', 'email']

// Admins manage their own account in Settings, so they cannot lock themselves out here.
const findManagedUser = async (req) => {
    const { id } = req.params
    const user = mongoose.isValidObjectId(id) ? await User.findById(id) : null

    if (!user) throw new ApiError(404, 'User not found')
    if (user._id.equals(req.user._id)) throw new ApiError(400, 'You cannot do this to your own account')
    return user
}

const listUsers = async (req, res) => {
    const { page, pageSize, skip } = getPagination(req.query, PAGE_SIZE)
    const filter = buildSearchFilter(req.query.search, SEARCH_FIELDS)
    const [users, total] = await Promise.all([
        User.find(filter).sort({ _id: -1 }).skip(skip).limit(pageSize),
        User.countDocuments(filter),
    ])

    res.json({ items: users.map(toAdminRow), page, totalPages: countPages(total, pageSize), total })
}

const setBlocked = async (req, res) => {
    const { isBlocked } = req.body
    if (typeof isBlocked !== 'boolean') throw new ApiError(400, 'isBlocked must be true or false')

    const user = await findManagedUser(req)
    user.isBlocked = isBlocked
    await user.save({ validateModifiedOnly: true })
    res.json(toAdminRow(user))
}

const setRole = async (req, res) => {
    const { role } = req.body
    if (!Object.values(ROLES).includes(role)) throw new ApiError(400, 'Role is not valid')

    const user = await findManagedUser(req)
    user.role = role
    await user.save({ validateModifiedOnly: true })
    res.json(toAdminRow(user))
}

const resetPassword = async (req, res) => {
    const user = await findManagedUser(req)
    user.password = await hashPassword(req.body.newPassword)
    user.tokenVersion += 1
    await user.save({ validateModifiedOnly: true })
    res.status(204).end()
}

const deleteUser = async (req, res) => {
    await deleteUserAndData(await findManagedUser(req))
    res.status(204).end()
}

module.exports = { listUsers, setBlocked, setRole, resetPassword, deleteUser }
