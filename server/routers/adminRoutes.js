const express = require('express')
const admin = require('../controllers/adminController')
const requireAdmin = require('../middleware/requireAdmin')
const { requireAuth } = require('../middleware/requireAuth')
const asyncHandler = require('../utils/asyncHandler')

const router = express.Router()

router.use(requireAuth, requireAdmin)

router.get('/users', asyncHandler(admin.listUsers))
router.patch('/users/:id/blocked', asyncHandler(admin.setBlocked))
router.patch('/users/:id/role', asyncHandler(admin.setRole))
router.put('/users/:id/password', asyncHandler(admin.resetPassword))
router.delete('/users/:id', asyncHandler(admin.deleteUser))

module.exports = router
