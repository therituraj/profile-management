const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// Builds a case-insensitive "contains" filter. An empty search matches everything.
const buildSearchFilter = (search, fields) => {
    const text = typeof search === 'string' ? search.trim().slice(0, 100) : ''
    if (!text) return {}

    const pattern = new RegExp(escapeRegex(text), 'i')
    return { $or: fields.map((field) => ({ [field]: pattern })) }
}

module.exports = { buildSearchFilter }
