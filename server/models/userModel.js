const mongoose = require('mongoose')
const validator = require('validator')
const { COVER_COLORS, GENDERS, ROLES } = require('../config/constants')

const { Schema } = mongoose

// Makes "Ritu" and "ritu" count as the same username or email.
const CASE_INSENSITIVE = { locale: 'en', strength: 2 }

const MIN_YEAR = 1900
const MAX_YEAR = 2100

const text = (label, maxLength) => ({
    type: String,
    trim: true,
    default: '',
    maxlength: [maxLength, `${label} can have at most ${maxLength} characters`],
})

const requiredText = (label, maxLength) => ({
    ...text(label, maxLength),
    default: undefined,
    required: [true, `${label} is required`],
})

const year = (label) => ({
    type: Number,
    min: [MIN_YEAR, `${label} is not a valid year`],
    max: [MAX_YEAR, `${label} is not a valid year`],
})

const endYear = {
    ...year('End year'),
    validate: {
        validator(value) {
            return !value || !this.startYear || value >= this.startYear
        },
        message: 'End year cannot be before start year',
    },
}

// Only http(s) links are allowed, which also rules out "javascript:" links.
const link = (label) => ({
    ...text(label, 200),
    validate: {
        validator: (value) =>
            !value || validator.isURL(value, { protocols: ['http', 'https'], require_protocol: true }),
        message: `${label} must be a full link starting with http:// or https://`,
    },
})

const maxItems = (label, limit) => ({
    validator: (items) => items.length <= limit,
    message: `You can add at most ${limit} ${label}`,
})

const educationSchema = new Schema({
    school: requiredText('School', 100),
    degree: text('Degree', 100),
    startYear: year('Start year'),
    endYear,
}, { _id: false })

const experienceSchema = new Schema({
    title: requiredText('Job title', 100),
    company: requiredText('Company', 100),
    startYear: year('Start year'),
    endYear,
    description: text('Job description', 500),
}, { _id: false })

const projectSchema = new Schema({
    title: requiredText('Project title', 100),
    link: link('Project link'),
    description: text('Project description', 500),
}, { _id: false })

const socialLinksSchema = new Schema({
    website: link('Website'),
    github: link('GitHub'),
    linkedin: link('LinkedIn'),
    twitter: link('Twitter'),
}, { _id: false })

const userSchema = new Schema({
    // Account
    name: requiredText('Name', 60),
    username: {
        type: String,
        required: [true, 'Username is required'],
        trim: true,
        lowercase: true,
        match: [/^[a-z0-9_]{3,30}$/, 'Username must be 3-30 letters, numbers or underscores'],
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        trim: true,
        lowercase: true,
        validate: [validator.isEmail, 'Email is not valid'],
    },
    password: { type: String, required: true, select: false },
    role: { type: String, enum: Object.values(ROLES), default: ROLES.USER },
    isBlocked: { type: Boolean, default: false },
    // Increasing this number logs the user out everywhere.
    tokenVersion: { type: Number, default: 0 },

    // Profile
    avatar: { type: String, default: '' },
    // Empty means "choose one for me". See utils/coverColor.js.
    coverColor: {
        type: String,
        enum: { values: ['', ...COVER_COLORS], message: 'Cover colour is not valid' },
        default: '',
    },
    openToWork: { type: Boolean, default: false },
    isPublic: { type: Boolean, default: true },
    bio: text('Bio', 500),
    phone: {
        ...text('Phone', 20),
        match: [/^(\+?[0-9 ()-]{7,20})?$/, 'Phone number is not valid'],
    },
    location: text('Location', 100),
    dateOfBirth: {
        type: Date,
        default: null,
        validate: {
            validator: (date) => !date || (date <= new Date() && date.getFullYear() >= MIN_YEAR),
            message: 'Date of birth is not valid',
        },
    },
    gender: { type: String, enum: { values: GENDERS, message: 'Gender is not valid' }, default: '' },
    occupation: text('Occupation', 100),
    skills: { type: [text('Skill', 40)], validate: maxItems('skills', 30) },
    education: { type: [educationSchema], validate: maxItems('education entries', 10) },
    experience: { type: [experienceSchema], validate: maxItems('work experiences', 20) },
    projects: { type: [projectSchema], validate: maxItems('projects', 20) },
    socialLinks: { type: socialLinksSchema, default: () => ({}) },

    // Other users this user has bookmarked
    savedProfiles: [{ type: Schema.Types.ObjectId, ref: 'User' }],
}, { timestamps: true })

userSchema.index({ username: 1 }, { unique: true, collation: CASE_INSENSITIVE })

userSchema.statics.findByUsername = function (username) {
    return this.findOne({ username: String(username) }).collation(CASE_INSENSITIVE)
}

userSchema.statics.findByEmail = function (email) {
    return this.findOne({ email: String(email).trim() }).collation(CASE_INSENSITIVE)
}

// Usernames cannot contain "@", so it tells the two apart.
userSchema.statics.findByLogin = function (login) {
    const identifier = String(login).trim()
    return identifier.includes('@') ? this.findByEmail(identifier) : this.findByUsername(identifier)
}

module.exports = mongoose.model('User', userSchema)
