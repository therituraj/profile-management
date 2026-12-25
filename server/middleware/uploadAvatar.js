const multer = require('multer')
const { MAX_AVATAR_BYTES } = require('../config/constants')

// Kept in memory so the content can be checked before anything is written to disk.
const uploadAvatar = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: MAX_AVATAR_BYTES, files: 1 },
}).single('avatar')

module.exports = uploadAvatar
