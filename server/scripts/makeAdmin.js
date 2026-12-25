// Usage: npm run make-admin -- someone@example.com
require('dotenv').config()
const mongoose = require('mongoose')
const { ROLES } = require('../config/constants')
const User = require('../models/userModel')

const makeAdmin = async (login) => {
    if (!login) throw new Error('Give the email or username of the user')

    await mongoose.connect(process.env.DB_URI)
    const user = await User.findByLogin(login)
    if (!user) throw new Error('No user found with that email or username')

    user.role = ROLES.ADMIN
    await user.save({ validateModifiedOnly: true })
    console.log(`${user.username} is now an admin`)
}

makeAdmin(process.argv[2])
    .catch((error) => {
        console.error(error.message)
        process.exitCode = 1
    })
    .finally(() => mongoose.disconnect())
