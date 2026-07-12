# Password Manager

A full-stack password vault app for storing and organizing login credentials, built with the MERN stack.

## What it does

- Add, view, and organize saved credentials (site name, username, password, website, category)
- Mark items as favorites for quick access
- Generate passwords via a built-in generator component
- Persists data in MongoDB through a REST API

## Tech Used

**Frontend**
- React (Vite)
- Redux Toolkit for state management
- React Hook Form for form handling
- Tailwind CSS
- React Toastify for notifications
- FontAwesome icons

**Backend**
- Node.js + Express
- MongoDB with Mongoose
- CORS + dotenv for config

## Project Structure

```
Password-Manager/
├── Frontend/     # React + Vite app
└── Backend/      # Express API + MongoDB models
```

## Run it locally

**Backend**
```bash
cd Backend
npm install
# create a .env file with MONGO_URI and PORT
npm start
```

**Frontend**
```bash
cd Frontend
npm install
npm run dev
```

## Current limitations (being actively addressed)

- No user authentication yet — the vault isn't tied to individual users
- Passwords are stored as plain text, not encrypted
- No login/session handling

## Roadmap (v2)

- [ ] Add real user authentication (signup/login)
- [ ] Encrypt stored passwords instead of storing plain text
- [ ] Add proper session/token handling
- [ ] Deploy live with a production database

## Status

Actively being upgraded from a working prototype into a proper resume-ready project (auth + encryption + deployment).