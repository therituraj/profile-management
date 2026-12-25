const getCoverColor = require('./coverColor')

// Each function returns only the fields its audience may see.

const toSummary = (user) => ({
    name: user.name,
    username: user.username,
    avatar: user.avatar,
    coverColor: getCoverColor(user),
    openToWork: user.openToWork,
    occupation: user.occupation,
    location: user.location,
    skills: user.skills,
})

// Shown to other people: no email, phone or date of birth.
const toPublicProfile = (user) => ({
    ...toSummary(user),
    bio: user.bio,
    gender: user.gender,
    education: user.education,
    experience: user.experience,
    projects: user.projects,
    socialLinks: user.socialLinks,
    createdAt: user.createdAt,
})

const toOwnProfile = (user) => ({
    ...toPublicProfile(user),
    email: user.email,
    phone: user.phone,
    dateOfBirth: user.dateOfBirth,
    isPublic: user.isPublic,
    role: user.role,
})

const toAdminRow = (user) => ({
    id: user._id,
    name: user.name,
    username: user.username,
    email: user.email,
    avatar: user.avatar,
    coverColor: getCoverColor(user),
    role: user.role,
    isBlocked: user.isBlocked,
    createdAt: user.createdAt,
})

module.exports = { toSummary, toPublicProfile, toOwnProfile, toAdminRow }
