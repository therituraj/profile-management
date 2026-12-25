const LoginActivity = require('../models/loginActivityModel')
const User = require('../models/userModel')
const ApiError = require('../utils/ApiError')
const describeDevice = require('../utils/describeDevice')
const { hashPassword, isPasswordCorrect } = require('../utils/password')
const { createSession } = require('../utils/token')
const { toOwnProfile } = require('../utils/userViews')

const startSession = async (req, user, rememberMe) => {
    await LoginActivity.create({
        user: user._id,
        device: describeDevice(req.headers['user-agent']),
        ip: req.ip,
    })

    return { ...createSession(user, rememberMe), user: toOwnProfile(user) }
}

const signup = async (req, res) => {
    const { name, email, username, password } = req.body

    const user = new User({ name, email, username, password: await hashPassword(password) })
    await user.validate()

    if (await User.findByEmail(user.email)) throw new ApiError(409, 'This email is already in use')
    if (await User.findByUsername(user.username)) throw new ApiError(409, 'This username is already in use')

    await user.save()
    res.status(201).json(await startSession(req, user, false))
}

const login = async (req, res) => {
    const { login: identifier, password, rememberMe } = req.body
    if (!identifier || !password) throw new ApiError(400, 'Enter your email or username and your password')

    const user = await User.findByLogin(identifier).select('+password')
    if (!user || !(await isPasswordCorrect(password, user.password))) {
        throw new ApiError(400, 'Incorrect login details')
    }
    if (user.isBlocked) throw new ApiError(403, 'This account has been blocked')

    res.json(await startSession(req, user, Boolean(rememberMe)))
}

module.exports = { signup, login }
