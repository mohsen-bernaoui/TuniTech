# TuniTech

A recruitment website: visitors browse job offers, users apply, and administrators manage jobs, candidates and accounts.

A university team project from 2024. The API's access control was rewritten and tested in 2026.

![Job offers](docs/screenshots/jobs.png)

| Home | Admin dashboard |
| --- | --- |
| ![Home](docs/screenshots/home.png) | ![Dashboard](docs/screenshots/dashboard.png) |

![Candidates](docs/screenshots/candidates.png)

## Run it

You need Node 22 or newer and MongoDB (`docker run -d -p 27017:27017 mongo:7` will do).

```bash
cd Backend
cp .env.example .env      # set JWT_SECRET, ADMIN_EMAIL and ADMIN_PASSWORD
npm ci
npm start

# in another terminal
cd TuniTech
npm ci
npm run dev
```

Open <http://localhost:5173> and sign in with the administrator from your `.env`.

## Who can do what

Enforced by the API and covered by [Backend/test](Backend/test/access.test.js):

- Anyone can read job offers.
- A signed-in user can apply once per job and read or edit only their own account. Only an administrator can change a role.
- Only an administrator posts or archives jobs and lists users and candidates.
- Password hashes are never returned. An archived account loses access at once.

## Built with

React, TypeScript, Vite, Tailwind and shadcn/ui; Node, Express 5, Mongoose and MongoDB; GitHub Actions.

## Known limits

- The "Reports" and "Documents" dashboard tabs and several footer links are placeholders.
- The web app does not pass a strict TypeScript check; CI builds it with Vite only.
- The API address is fixed to `http://localhost:3000` in the web app.
