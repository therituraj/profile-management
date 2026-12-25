require('dotenv').config()
const mongoose = require('mongoose')
const app = require('./app')
const User = require('./models/userModel')
const { getSecret } = require('./utils/token')

const port = process.env.PORT || 5000

const start = async () => {
    if (!process.env.DB_URI || !getSecret()) {
        throw new Error('Set DB_URI and JWT_SECRET in server/.env (see .env.example)')
    }

    await mongoose.connect(process.env.DB_URI)
    // Creates the unique indexes. Fails if existing accounts share a username.
    await User.init()

    app.listen(port, () => console.log(`Database connected, listening on port ${port}`))
}

start().catch((error) => {
    console.error('Server could not start:', error.message)
    process.exit(1)
})
