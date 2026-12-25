const express = require('express')
const helmet = require('helmet')
const { AVATAR_DIR, AVATAR_URL_PREFIX } = require('./config/constants')
const { errorHandler, notFound } = require('./middleware/errorHandler')
const accountRoutes = require('./routers/accountRoutes')
const adminRoutes = require('./routers/adminRoutes')
const authRoutes = require('./routers/authRoutes')
const profileRoutes = require('./routers/profileRoutes')

const app = express()

// Read the visitor's real IP when a proxy on this machine forwards the request.
app.set('trust proxy', 'loopback')

app.use(helmet())
app.use(express.json())
app.use(AVATAR_URL_PREFIX, express.static(AVATAR_DIR))

app.use('/api/user', authRoutes)
app.use('/api/account', accountRoutes)
app.use('/api/profiles', profileRoutes)
app.use('/api/admin', adminRoutes)

app.use(notFound)
app.use(errorHandler)

module.exports = app
