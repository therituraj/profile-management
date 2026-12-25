const { COVER_COLORS } = require('../config/constants')

// Users who have not picked a colour always get the same one, based on their username.
const getCoverColor = ({ coverColor, username }) => {
    if (coverColor) return coverColor

    const sum = [...username].reduce((total, letter) => total + letter.codePointAt(0), 0)
    return COVER_COLORS[sum % COVER_COLORS.length]
}

module.exports = getCoverColor
