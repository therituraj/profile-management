// Order matters: Edge and Opera also contain "Chrome", and Chrome also contains "Safari".
const BROWSERS = [
    [/Edg/, 'Edge'],
    [/OPR|Opera/, 'Opera'],
    [/Firefox|FxiOS/, 'Firefox'],
    [/Chrome|CriOS/, 'Chrome'],
    [/Safari/, 'Safari'],
]

// Android also contains "Linux", and iPhones also contain "Mac OS X".
const SYSTEMS = [
    [/Android/, 'Android'],
    [/iPhone|iPad/, 'iOS'],
    [/Windows/, 'Windows'],
    [/Mac OS X/, 'macOS'],
    [/Linux/, 'Linux'],
]

const findName = (rules, userAgent, fallback) => {
    const match = rules.find(([pattern]) => pattern.test(userAgent))
    return match ? match[1] : fallback
}

const describeDevice = (userAgent = '') => {
    const browser = findName(BROWSERS, userAgent, 'Unknown browser')
    const system = findName(SYSTEMS, userAgent, 'unknown device')

    return `${browser} on ${system}`
}

module.exports = describeDevice
