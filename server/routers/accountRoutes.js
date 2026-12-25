const express = require('express')
const account = require('../controllers/accountController')
const { listSaved, saveProfile, unsaveProfile } = require('../controllers/savedController')
const { passwordLimiter } = require('../middleware/rateLimiters')
const { requireAuth } = require('../middleware/requireAuth')
const uploadAvatar = require('../middleware/uploadAvatar')
const asyncHandler = require('../utils/asyncHandler')

const router = express.Router()

router.use(requireAuth)

router.get('/', asyncHandler(account.getProfile))
router.patch('/', asyncHandler(account.updateProfile))
router.delete('/', passwordLimiter, asyncHandler(account.deleteAccount))

router.put('/avatar', uploadAvatar, asyncHandler(account.updateAvatar))
router.delete('/avatar', asyncHandler(account.deleteAvatar))
router.put('/password', passwordLimiter, asyncHandler(account.changePassword))

router.get('/dashboard', asyncHandler(account.getDashboard))
router.get('/activity', asyncHandler(account.getLoginActivity))

router.get('/saved', asyncHandler(listSaved))
router.put('/saved/:username', asyncHandler(saveProfile))
router.delete('/saved/:username', asyncHandler(unsaveProfile))

module.exports = router
