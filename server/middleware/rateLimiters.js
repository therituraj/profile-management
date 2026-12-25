const rateLimit = require('express-rate-limit')

const MINUTE = 60 * 1000

const createLimiter = (options) => rateLimit({
    standardHeaders: true,
    legacyHeaders: false,
    // The tests create many accounts from one address.
    skip: () => process.env.NODE_ENV === 'test',
    message: { error: 'Too many attempts. Please try again later' },
    ...options,
})

// Slows down password guessing. Only failed attempts count.
const passwordLimiter = createLimiter({
    windowMs: 15 * MINUTE,
    limit: 10,
    skipSuccessfulRequests: true,
})

const signupLimiter = createLimiter({ windowMs: 60 * MINUTE, limit: 20 })

module.exports = { passwordLimiter, signupLimiter }
