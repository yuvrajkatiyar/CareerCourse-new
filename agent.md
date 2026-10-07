# CareerCourse — Agent Handoff

This file is a quick orientation guide for AI agents and contributors. Treat the source code and the root [README.md](./README.md) as authoritative; update this handoff when the architecture or project state materially changes.

## Project at a glance

CareerCourse is a full-stack course discovery app. Users can browse and filter online courses, view course details, and take a career quiz that recommends courses. It also has account registration/login and an admin interface for course management.

The repository contains two separately installed Node.js apps:

- `frontend/`: React single-page app built with Vite.
- `backend/`: Express API backed by MongoDB/Mongoose.

## Architecture and important files

### Frontend (`frontend/`)

- `src/main.jsx` mounts the React app and global CSS.
- `src/App.jsx` defines React Router routes and wraps routed pages with the shared navbar, scroll-to-top helper, and footer.
- `src/pages/` contains page-level UI:
  - `home.jsx`: landing page.
  - `course.jsx`, `coursedetails.jsx`: course catalog and detail view.
  - `carrerquiz.jsx`: career quiz and course recommendations (filename and route are spelled `carrerquiz`).
  - `login.jsx`, `register.jsx`: user authentication.
  - `AdminLogin.jsx`, `admindashboard.jsx`, `adminform.jsx`: admin login and course-management UI.
  - `about.jsx`, `contact.jsx`, `disclaimer.jsx`, `privacypolicy.jsx`: informational pages.
- `src/components/` contains shared navigation/footer, scroll handling, and `ProtectedAdminRoute.jsx`.
- `src/index.css` and `src/App.css` contain global and app styles. Tailwind CSS is integrated through Vite.
- `vite.config.js` configures React and Tailwind; `vercel.json` rewrites paths for SPA routing.

### Backend (`backend/`)

- `server.js` loads environment variables, configures Express/CORS/JSON parsing, mounts routers, connects Mongoose, and starts the HTTP server.
- `routes/authRoutes.js` implements registration and login. Passwords are hashed with bcryptjs; login signs a JWT.
- `routes/courseRoutes.js` implements public course reads and JWT/admin-protected create, update, and delete operations.
- `middleware/authMiddleware.js` verifies bearer JWTs and populates `req.user`.
- `middleware/adminMiddleware.js` requires the JWT role to be `admin`.
- `models/User.js` defines user identity, unique email, hashed password, and `user`/`admin` role.
- `models/Course.js` defines course metadata and timestamps.

### Request and authorization flow

The frontend currently calls the deployed backend base URL (`https://careercourse-3dj3.onrender.com`) directly in page components; there is no shared API client or configured Vite API proxy. The backend API is mounted at `/api/auth` and `/api/courses`.

Login stores the JWT, user name, and role in browser `localStorage`. Admin CRUD API calls send the token as a bearer authorization header. The backend remains the authorization boundary: course mutations require both a valid token and an `admin` role. Public registration creates regular users; no admin-role provisioning API is present in the inspected routes.

## Running and checking the project

Use the root [README.md](./README.md) for prerequisites, MongoDB setup, environment variable names, and deployment guidance. Install dependencies independently in `backend/` and `frontend/`.

- Backend development server: from `backend/`, run `npm run dev` (nodemon starts `server.js`; default port is 5000).
- Frontend development server: from `frontend/`, run `npm run dev` (Vite; normally port 5173).
- Frontend production build: from `frontend/`, run `npm run build`.
- Frontend lint: from `frontend/`, run `npm run lint`.
- Backend `npm test` is currently a placeholder that exits with an error; no backend test suite is configured in its package scripts.

The frontend currently targets the deployed API even during local development. The root README calls this out; changing the API URL to an environment-based setting would require updating the frontend call sites consistently.

## Current repository snapshot

Snapshot recorded 2026-10-07. The current branch was `main`, with `aa389ab` (`Remove node_modules from repository`) as the latest commit at inspection time.

There were already uncommitted edits in these files before this handoff was created:

- `backend/routes/courseRoutes.js`: changes are formatting/reflow of the existing route handlers.
- `frontend/src/App.jsx`: removes a blank line and an obsolete commented import.
- `frontend/src/components/ProtectedAdminRoute.jsx`: reformats the access-denied markup and adds its footer to that view.
- `frontend/src/pages/course.jsx`: removes a hero-section comment.

These changes are pre-existing work, not part of this handoff. Do not discard or overwrite them without inspecting the current diff and coordinating with the user.

## Notes for the next agent

- Read this file and the root README first, then inspect the relevant implementation before editing.
- Check `git status` and `git diff` before making changes; the snapshot above can become stale.
- Do not print, commit, or share secrets from environment files. Environment variable names and setup placeholders are documented in the root README.
- `frontend/README.md` is the unmodified Vite starter guide; use the root README for project-specific setup.
- `App.jsx` currently declares `/admindashboard` twice: one declaration wraps `AdminDashboard` in `ProtectedAdminRoute`, and a later declaration renders it directly. Review the route behavior before changing admin routing.
