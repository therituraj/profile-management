const multer = require('multer')
const mongoose = require('mongoose')
const ApiError = require('../utils/ApiError')

const DUPLICATE_KEY = 11000

const getValidationMessage = (error) => {
    // The last entry is the most specific one, such as "education.0.school".
    const details = Object.values(error.errors).pop()
    return details.name === 'CastError' ? `Invalid value for ${details.path}` : details.message
}

// Turns errors from libraries into errors that are safe to show to the user.
const toApiError = (error) => {
    if (error instanceof ApiError) return error

    if (error instanceof mongoose.Error.ValidationError) {
        return new ApiError(400, getValidationMessage(error))
    }
    if (error.code === DUPLICATE_KEY) {
        const field = Object.keys(error.keyPattern || {})[0] || 'value'
        return new ApiError(409, `This ${field} is already in use`)
    }
    if (error instanceof multer.MulterError) {
        const isTooLarge = error.code === 'LIMIT_FILE_SIZE'
        return new ApiError(400, isTooLarge ? 'Profile picture must be smaller than 2 MB' : 'Upload failed')
    }
    if (error.status >= 400 && error.status < 500) {
        return new ApiError(error.status, 'Invalid request')
    }
    return null
}

const notFound = (req, res, next) => next(new ApiError(404, 'Not found'))

// Express recognises error handlers by their four parameters.
const errorHandler = (error, req, res, next) => {
    const apiError = toApiError(error)
    if (!apiError) {
        console.error(error)
        return res.status(500).json({ error: 'Something went wrong. Please try again' })
    }
    res.status(apiError.status).json({ error: apiError.message })
}

module.exports = { notFound, errorHandler }
