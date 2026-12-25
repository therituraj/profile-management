const ProfileVisit = require('../models/profileVisitModel')
const User = require('../models/userModel')
const { VISIBLE_TO_OTHERS, findVisibleProfile, isSameUser } = require('../services/visibleProfiles')
const { countPages, getPagination } = require('../utils/pagination')
const { buildSearchFilter } = require('../utils/search')
const { toPublicProfile, toSummary } = require('../utils/userViews')

const PAGE_SIZE = 12
const SEARCH_FIELDS = ['name', 'username', 'location', 'skills']

const searchProfiles = async (req, res) => {
    const { page, pageSize, skip } = getPagination(req.query, PAGE_SIZE)
    const filter = {
        ...VISIBLE_TO_OTHERS,
        ...buildSearchFilter(req.query.search, SEARCH_FIELDS),
    }
    if (req.query.openToWork === 'true') filter.openToWork = true

    const [users, total] = await Promise.all([
        User.find(filter).sort({ name: 1, _id: 1 }).skip(skip).limit(pageSize),
        User.countDocuments(filter),
    ])

    res.json({ items: users.map(toSummary), page, totalPages: countPages(total, pageSize), total })
}

const recordVisit = (profile, visitor) =>
    ProfileVisit.updateOne(
        { profile: profile._id, visitor: visitor._id },
        { visitedAt: new Date() },
        { upsert: true }
    )

const getPublicProfile = async (req, res) => {
    const viewer = req.user
    const profile = await findVisibleProfile(req.params.username, viewer)
    const isOwner = isSameUser(profile, viewer)

    if (viewer && !isOwner) await recordVisit(profile, viewer)

    res.json({
        ...toPublicProfile(profile),
        isOwner,
        isSaved: Boolean(viewer?.savedProfiles.includes(profile._id)),
    })
}

module.exports = { searchProfiles, getPublicProfile }
