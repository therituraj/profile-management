const jwt = require('jsonwebtoken')
const { TOKEN_LIFETIME } = require('../config/constants')

// SCRET is the old, misspelled variable name. It still works for existing setups.
const getSecret = () => process.env.JWT_SECRET || process.env.SCRET

const createSession = (user, rememberMe) => {
    const token = jwt.sign(
        { _id: user._id, tokenVersion: user.tokenVersion },
        getSecret(),
        { expiresIn: rememberMe ? TOKEN_LIFETIME.REMEMBERED : TOKEN_LIFETIME.SHORT }
    )
    const { exp } = jwt.decode(token)

    return { token, expiresAt: exp * 1000 }
}

const verifyToken = (token) => jwt.verify(token, getSecret())

module.exports = { getSecret, createSession, verifyToken }
