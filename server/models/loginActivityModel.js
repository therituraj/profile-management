const mongoose = require('mongoose')
const { LOGIN_ACTIVITY_RETENTION_DAYS } = require('../config/constants')

const SECONDS_PER_DAY = 24 * 60 * 60

const loginActivitySchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    device: { type: String, required: true },
    ip: { type: String, required: true },
    // MongoDB removes old entries automatically.
    createdAt: {
        type: Date,
        default: Date.now,
        expires: LOGIN_ACTIVITY_RETENTION_DAYS * SECONDS_PER_DAY,
    },
})

module.exports = mongoose.model('LoginActivity', loginActivitySchema)
