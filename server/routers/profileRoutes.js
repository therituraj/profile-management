const express = require('express')
const { getPublicProfile, searchProfiles } = require('../controllers/profileController')
const { optionalAuth, requireAuth } = require('../middleware/requireAuth')
const asyncHandler = require('../utils/asyncHandler')

const router = express.Router()

router.get('/', requireAuth, asyncHandler(searchProfiles))
router.get('/:username', optionalAuth, asyncHandler(getPublicProfile))

module.exports = router
