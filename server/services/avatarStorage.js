const crypto = require('crypto')
const fs = require('fs/promises')
const path = require('path')
const ApiError = require('../utils/ApiError')
const { AVATAR_DIR, AVATAR_URL_PREFIX } = require('../config/constants')

// Checks the file's first bytes, because its name and declared type can be faked.
const detectImageExtension = (buffer) => {
    if (buffer.subarray(0, 3).toString('hex') === 'ffd8ff') return 'jpg'
    if (buffer.subarray(0, 8).toString('hex') === '89504e470d0a1a0a') return 'png'

    const isWebp = buffer.toString('latin1', 0, 4) === 'RIFF' && buffer.toString('latin1', 8, 12) === 'WEBP'
    return isWebp ? 'webp' : null
}

// Saves the image and returns the URL it is served from.
const saveAvatar = async (buffer) => {
    const extension = detectImageExtension(buffer)
    if (!extension) throw new ApiError(400, 'Profile picture must be a JPG, PNG or WebP image')

    const fileName = `${crypto.randomUUID()}.${extension}`
    await fs.mkdir(AVATAR_DIR, { recursive: true })
    await fs.writeFile(path.join(AVATAR_DIR, fileName), buffer)

    return `${AVATAR_URL_PREFIX}/${fileName}`
}

const removeAvatar = async (avatarUrl) => {
    if (!avatarUrl) return
    await fs.rm(path.join(AVATAR_DIR, path.basename(avatarUrl)), { force: true })
}

module.exports = { saveAvatar, removeAvatar }
