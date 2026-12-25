# Profile Management System

A MERN app (MongoDB, Express, React, Node.js) for creating, managing and sharing user profiles.

## Features

- **Account:** sign up, log in with email or username, "Remember me", change password, delete account
- **Profile:** personal details, skills, projects, education, work experience and social links
- **Personal look:** cover colour and profile picture, with coloured initials when there is no picture
- **Privacy:** public or private profiles; email, phone and date of birth are never shown to others
- **People:** public profile pages at `/u/:username`, live search, an "Open to work" filter, share links and a private list of saved people
- **Dashboard:** profile completion, number of profile viewers, saved people and recent logins
- **Login activity:** date, device and IP address of logins from the last 90 days
- **Admin:** search, block and delete users, change roles and reset passwords
- Dark mode and mobile layout

## Setup

You need Node.js 18 or newer and a MongoDB database.

```bash
git clone https://github.com/enrituraj/profile-management.git
cd profile-management

# Terminal 1: API on http://localhost:5000
cd server
npm install
cp .env.example .env   # then set JWT_SECRET
npm run dev

# Terminal 2: website on http://localhost:3000
cd client
npm install
npm start
```

### Create the first admin

Sign up on the website, then run this in `server`:

```bash
npm run make-admin -- you@example.com
```

## Tests

```bash
cd server
npm test
```

The tests use a temporary in-memory database. The first run downloads MongoDB.

## Project structure

```
server/
  config/       constants
  controllers/  request handlers
  middleware/   authentication, rate limits, uploads, errors
  models/       database schemas and validation rules
  routers/      URLs
  services/     avatar files, profile visibility and account deletion
  utils/        small helper functions
client/src/
  api/          sends requests to the server
  components/   reusable parts of the interface
  context/      logged-in user and theme
  hooks/        shared React logic
  pages/        one file per page
  scss/         colours, layout and shared styles
```

Profile pictures are stored in `server/uploads/avatars`. Use persistent storage for that folder when you deploy.
