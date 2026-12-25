const bcrypt = require('bcrypt')
const validator = require('validator')
const ApiError = require('./ApiError')

const SALT_ROUNDS = 10
const MAX_PASSWORD_BYTES = 72 // bcrypt ignores everything after 72 bytes

const hashPassword = async (password) => {
    if (typeof password !== 'string' || !validator.isStrongPassword(password)) {
        throw new ApiError(400, 'Password needs at least 8 characters with an uppercase letter, a lowercase letter, a number and a symbol')
    }
    if (Buffer.byteLength(password) > MAX_PASSWORD_BYTES) {
        throw new ApiError(400, 'Password is too long')
    }

    return bcrypt.hash(password, SALT_ROUNDS)
}

const isPasswordCorrect = async (password, hash) =>
    typeof password === 'string' && bcrypt.compare(password, hash)

module.exports = { hashPassword, isPasswordCorrect }
