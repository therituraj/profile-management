const assert = require('node:assert/strict')
const { after, before, beforeEach, test } = require('node:test')
const { MongoMemoryServer } = require('mongodb-memory-server')
const mongoose = require('mongoose')
const request = require('supertest')

process.env.NODE_ENV = 'test'
process.env.JWT_SECRET = 'test-secret'
const app = require('../app')
const User = require('../models/userModel')

const PASSWORD = 'Str0ng!pass'
const PNG = Buffer.from('89504e470d0a1a0a0000', 'hex')

let database

const signup = async (username) => {
    const response = await request(app)
        .post('/api/user/signup')
        .send({ name: `Name ${username}`, email: `${username}@example.com`, username, password: PASSWORD })
    assert.equal(response.status, 201, response.body.error)
    return response.body
}

const login = (identifier, password = PASSWORD) =>
    request(app).post('/api/user/login').send({ login: identifier, password })

// Sends a request as the user who owns the session.
const as = (session, method, url) =>
    request(app)[method](url).set('Authorization', `Bearer ${session.token}`)

before(async () => {
    database = await MongoMemoryServer.create()
    await mongoose.connect(database.getUri())
    await User.init()
})

beforeEach(() => mongoose.connection.db.collection('users').deleteMany({}))

after(async () => {
    await mongoose.disconnect()
    await database.stop()
})

test('users can log in with email or username, in any letter case', async () => {
    await signup('alice')

    assert.equal((await login('Alice@Example.com')).status, 200)
    assert.equal((await login('ALICE')).status, 200)
    assert.equal((await login('alice', 'wrong')).status, 400)
    assert.equal((await login({ $ne: null })).status, 400)
})

test('signup rejects weak passwords and taken usernames', async () => {
    await signup('alice')
    const attempt = (changes) => request(app).post('/api/user/signup').send({
        name: 'Bob', email: 'bob@example.com', username: 'bob', password: PASSWORD, ...changes,
    })

    assert.equal((await attempt({ password: 'weak' })).status, 400)
    assert.equal((await attempt({ username: 'Alice' })).status, 409)
    assert.equal((await attempt({ email: 'ALICE@example.com' })).status, 409)
})

test('profile updates are validated and cannot change the role', async () => {
    const alice = await signup('alice')
    const update = (body) => as(alice, 'patch', '/api/account').send(body)

    const saved = await update({
        bio: 'Hello', role: 'admin', skills: ['React'], education: [{ school: 'MIT', startYear: 2015, endYear: 2019 }],
    })
    assert.equal(saved.status, 200)
    assert.equal(saved.body.bio, 'Hello')
    assert.equal(saved.body.role, 'user')

    const badLink = await update({ socialLinks: { website: 'javascript:alert(1)' } })
    assert.equal(badLink.status, 400)
    assert.match(badLink.body.error, /Website must be/)

    const badYears = await update({ education: [{ school: 'MIT', startYear: 2019, endYear: 2015 }] })
    assert.equal(badYears.status, 400)
    assert.match(badYears.body.error, /End year/)
})

test('public profiles hide private details, and private profiles stay hidden', async () => {
    const alice = await signup('alice')
    const bob = await signup('bob')
    await as(alice, 'patch', '/api/account').send({ phone: '+91 98765 43210', dateOfBirth: '2000-01-01' })

    const profile = await request(app).get('/api/profiles/alice')
    assert.equal(profile.status, 200)
    for (const field of ['email', 'phone', 'dateOfBirth', 'password']) {
        assert.equal(field in profile.body, false, field)
    }

    await as(alice, 'patch', '/api/account').send({ isPublic: false })
    assert.equal((await as(bob, 'get', '/api/profiles/alice')).status, 404)
    assert.equal((await as(alice, 'get', '/api/profiles/alice')).status, 200)

    const results = await as(bob, 'get', '/api/profiles?search=name')
    assert.deepEqual(results.body.items.map((user) => user.username), ['bob'])
})

test('search matches skills and treats special characters as plain text', async () => {
    const alice = await signup('alice')
    await as(alice, 'patch', '/api/account').send({ skills: ['C++'] })

    assert.equal((await as(alice, 'get', '/api/profiles?search=c%2B%2B')).body.items.length, 1)
    assert.equal((await as(alice, 'get', '/api/profiles?search=.*')).body.items.length, 0)
})

test('only real images are accepted as profile pictures', async () => {
    const alice = await signup('alice')
    const upload = (content) =>
        as(alice, 'put', '/api/account/avatar').attach('avatar', content, 'picture.png')

    assert.equal((await upload(Buffer.from('<script>'))).status, 400)

    const saved = await upload(PNG)
    assert.equal(saved.status, 200)
    assert.equal((await request(app).get(saved.body.avatar)).status, 200)

    await as(alice, 'delete', '/api/account/avatar')
    assert.equal((await request(app).get(saved.body.avatar)).status, 404)
})

test('changing the password logs out other sessions', async () => {
    const oldSession = await signup('alice')
    const change = (currentPassword) => as(oldSession, 'put', '/api/account/password')
        .send({ currentPassword, newPassword: 'N3w!password' })

    assert.equal((await change('wrong')).status, 400)

    const changed = await change(PASSWORD)
    assert.equal(changed.status, 200)
    assert.equal((await as(oldSession, 'get', '/api/account')).status, 401)
    assert.equal((await as(changed.body, 'get', '/api/account')).status, 200)
})

test('dashboard shows completion and recent logins', async () => {
    const alice = await signup('alice')
    const dashboard = await as(alice, 'get', '/api/account/dashboard')

    assert.equal(dashboard.body.completion.percentage, 0)
    assert.equal(dashboard.body.recentLogins.length, 1)
})

test('people can be saved, and saved lists follow privacy and deletion', async () => {
    const alice = await signup('alice')
    const bob = await signup('bob')
    const savedNames = async () =>
        (await as(alice, 'get', '/api/account/saved')).body.map((user) => user.username)

    assert.equal((await as(alice, 'put', '/api/account/saved/alice')).status, 400)
    assert.equal((await as(alice, 'put', '/api/account/saved/bob')).status, 204)
    assert.deepEqual(await savedNames(), ['bob'])
    assert.equal((await as(alice, 'get', '/api/profiles/bob')).body.isSaved, true)

    await as(bob, 'patch', '/api/account').send({ isPublic: false })
    assert.deepEqual(await savedNames(), [])

    await as(bob, 'delete', '/api/account').send({ password: PASSWORD })
    const dashboard = await as(alice, 'get', '/api/account/dashboard')
    assert.equal(dashboard.body.savedCount, 0)
})

test('each visitor counts once, and own visits do not count', async () => {
    const alice = await signup('alice')
    const bob = await signup('bob')
    await as(bob, 'get', '/api/profiles/alice')
    await as(bob, 'get', '/api/profiles/alice')
    await as(alice, 'get', '/api/profiles/alice')

    assert.equal((await as(alice, 'get', '/api/account/dashboard')).body.viewerCount, 1)
})

test('search can be limited to people who are open to work', async () => {
    const alice = await signup('alice')
    await signup('bob')
    await as(alice, 'patch', '/api/account').send({ openToWork: true, projects: [{ title: 'Site' }], coverColor: 'teal' })

    const { items } = (await as(alice, 'get', '/api/profiles?openToWork=true')).body
    assert.deepEqual(items.map((user) => user.username), ['alice'])
    assert.equal(items[0].coverColor, 'teal')
    assert.equal((await as(alice, 'patch', '/api/account').send({ coverColor: 'red;' })).status, 400)
})

test('deleting an account requires the password', async () => {
    const alice = await signup('alice')

    assert.equal((await as(alice, 'delete', '/api/account').send({ password: 'wrong' })).status, 400)
    assert.equal((await as(alice, 'delete', '/api/account').send({ password: PASSWORD })).status, 204)
    assert.equal((await login('alice')).status, 400)
})

test('admins can manage other users, and nobody else can', async () => {
    const admin = await signup('admin')
    const bob = await signup('bob')
    await User.updateOne({ username: 'admin' }, { role: 'admin' })

    assert.equal((await as(bob, 'get', '/api/admin/users')).status, 403)

    const { items } = (await as(admin, 'get', '/api/admin/users')).body
    const urlOf = (username) => `/api/admin/users/${items.find((user) => user.username === username).id}`

    assert.equal((await as(admin, 'delete', urlOf('admin'))).status, 400)

    await as(admin, 'patch', `${urlOf('bob')}/blocked`).send({ isBlocked: true })
    assert.equal((await as(bob, 'get', '/api/account')).status, 401)
    assert.equal((await login('bob')).status, 403)

    await as(admin, 'patch', `${urlOf('bob')}/blocked`).send({ isBlocked: false })
    await as(admin, 'put', `${urlOf('bob')}/password`).send({ newPassword: 'N3w!password' })
    assert.equal((await login('bob', 'N3w!password')).status, 200)

    assert.equal((await as(admin, 'delete', urlOf('bob'))).status, 204)
})
