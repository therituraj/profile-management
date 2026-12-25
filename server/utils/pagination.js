const getPagination = (query, pageSize) => {
    const page = Math.max(1, Number.parseInt(query.page, 10) || 1)

    return { page, pageSize, skip: (page - 1) * pageSize }
}

const countPages = (total, pageSize) => Math.max(1, Math.ceil(total / pageSize))

module.exports = { getPagination, countPages }
