const express = require('express')
const { login, signup } = require('../controllers/authController')
const { passwordLimiter, signupLimiter } = require('../middleware/rateLimiters')
const asyncHandler = require('../utils/asyncHandler')

const router = express.Router()

router.post('/signup', signupLimiter, asyncHandler(signup))
router.post('/login', passwordLimiter, asyncHandler(login))

module.exports = router
