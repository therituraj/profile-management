const mongoose = require('mongoose')
const { VISIT_RETENTION_DAYS } = require('../config/constants')

const { ObjectId } = mongoose.Schema.Types
const SECONDS_PER_DAY = 24 * 60 * 60

// One entry per visitor and profile, so opening a profile twice counts once.
const profileVisitSchema = new mongoose.Schema({
    profile: { type: ObjectId, ref: 'User', required: true },
    visitor: { type: ObjectId, ref: 'User', required: true, index: true },
    // MongoDB removes old entries automatically.
    visitedAt: { type: Date, required: true, expires: VISIT_RETENTION_DAYS * SECONDS_PER_DAY },
})

profileVisitSchema.index({ profile: 1, visitor: 1 }, { unique: true })

module.exports = mongoose.model('ProfileVisit', profileVisitSchema)
