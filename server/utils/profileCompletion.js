const CHECKS = [
    ['Profile picture', (user) => user.avatar],
    ['Bio', (user) => user.bio],
    ['Phone', (user) => user.phone],
    ['Location', (user) => user.location],
    ['Date of birth', (user) => user.dateOfBirth],
    ['Occupation', (user) => user.occupation],
    ['Skills', (user) => user.skills.length > 0],
    ['Education', (user) => user.education.length > 0],
    ['Work experience', (user) => user.experience.length > 0],
    ['Projects', (user) => user.projects.length > 0],
    ['Social links', (user) => Object.values(user.socialLinks.toObject()).some(Boolean)],
]

const getProfileCompletion = (user) => {
    const missing = CHECKS.filter(([, isFilled]) => !isFilled(user)).map(([label]) => label)
    const percentage = Math.round(((CHECKS.length - missing.length) / CHECKS.length) * 100)

    return { percentage, missing }
}

module.exports = getProfileCompletion
