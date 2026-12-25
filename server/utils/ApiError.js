// An error whose message is safe to show to the user.
class ApiError extends Error {
    constructor(status, message) {
        super(message)
        this.status = status
    }
}

module.exports = ApiError
