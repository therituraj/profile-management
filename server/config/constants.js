const path = require('path')

const ROLES = { USER: 'user', ADMIN: 'admin' }

const GENDERS = ['', 'male', 'female', 'other', 'prefer not to say']

// The matching colour values are in client/src/scss/_base.scss.
const COVER_COLORS = ['blue', 'teal', 'coral', 'plum', 'forest', 'slate']

// Session length depends on the "Remember me" checkbox.
const TOKEN_LIFETIME = { SHORT: '1d', REMEMBERED: '14d' }

const AVATAR_DIR = path.join(__dirname, '..', 'uploads', 'avatars')
const AVATAR_URL_PREFIX = '/uploads/avatars'
const MAX_AVATAR_BYTES = 2 * 1024 * 1024

const LOGIN_ACTIVITY_RETENTION_DAYS = 90
const VISIT_RETENTION_DAYS = 90

module.exports = {
    ROLES,
    GENDERS,
    COVER_COLORS,
    TOKEN_LIFETIME,
    AVATAR_DIR,
    AVATAR_URL_PREFIX,
    MAX_AVATAR_BYTES,
    LOGIN_ACTIVITY_RETENTION_DAYS,
    VISIT_RETENTION_DAYS,
}
