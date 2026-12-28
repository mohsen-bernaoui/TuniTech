# TuniTech

[![CI](https://github.com/mohsen-bernaoui/TuniTech/actions/workflows/ci.yml/badge.svg)](https://github.com/mohsen-bernaoui/TuniTech/actions/workflows/ci.yml)

A recruitment platform. Candidates build a profile, apply and follow each application; recruiters move
people through the stages, schedule interviews and see how hiring is going. Every change that concerns
a candidate reaches them as a notification.

![Home page](docs/screenshots/home.png)

![Job offers](docs/screenshots/jobs.png)

**Stack:** React, TypeScript, Vite, Tailwind and shadcn/ui; Node, Express 5, Mongoose and MongoDB;
Docker Compose; GitHub Actions.

## From application to hire

```mermaid
flowchart LR
  apply([Candidate applies]) --> submitted[Submitted]
  submitted --> review[In review]
  review --> interview[Interview]
  interview --> hired[Hired]
  review --> rejected[Not retained]
  interview --> rejected
```

A recruiter moves the application; the candidate sees the new stage and is told about it.

## What a candidate can do

| | |
| --- | --- |
| ![My applications](docs/screenshots/my-applications.png) | ![Notifications](docs/screenshots/notifications.png) |
| Follow each application, with the interview date on it | Be told about every stage change and interview |

- Browse, search and filter job offers, save the interesting ones, apply once per job.
- Keep skills, work experience and education up to date; recruiters see them next to the application.

![Profile](docs/screenshots/profile.png)

## What a recruiter can do

![Applications pipeline](docs/screenshots/pipeline.png)

| | |
| --- | --- |
| ![Interviews](docs/screenshots/interviews.png) | ![Candidate details](docs/screenshots/candidate.png) |
| Schedule and cancel video or on-site interviews | Read a candidate's experience before deciding |
| ![Hiring report](docs/screenshots/hiring.png) | ![Users](docs/screenshots/users.png) |
| Applications by stage and by job, interviews, hires | Accounts, roles and demographics |

Recruiters also post and archive job offers and manage the candidate list.

## Run it

```bash
docker compose up -d --build          # web http://localhost:4610, API http://localhost:3010
docker compose run --rm demo          # sample jobs, candidates, applications and interviews
```

Sign in with `admin@example.com` (recruiter) or `amira@example.com` (candidate), password
`Demo-pass-2026`. These are for your own machine; set `ADMIN_PASSWORD` and `JWT_SECRET` anywhere else.

Without Docker you need Node 22 or newer and MongoDB: copy `Backend/.env.example` to `Backend/.env`,
then run `npm ci && npm start` in `Backend/` and `npm ci && npm run dev` in `TuniTech/`.

## Who can do what

Enforced by the API and covered by [Backend/test](Backend/test/access.test.js):

| | Visitor | Candidate | Recruiter |
| --- | :---: | :---: | :---: |
| Read job offers | yes | yes | yes |
| Apply, save jobs, keep a profile, read own applications and notifications | | yes | yes |
| Post and archive jobs, move applications, schedule interviews | | | yes |
| List users and candidates, change a role | | | yes |

Password hashes are never returned, signing up can never create an administrator, and an archived
account loses access at once.

## About

A university team project from 2024. In 2026 I rewrote the API's access control, added the hiring
pipeline, interviews, notifications and candidate profiles, and containerised it.

Known limits: several footer links are placeholders, and the web app does not yet pass a strict
TypeScript check, so it is built with Vite alone.
