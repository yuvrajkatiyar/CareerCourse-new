# CareerCourse

A full-stack web app that helps students and professionals discover online courses from platforms like Udemy, Coursera and YouTube, and find a learning path through a short career quiz.

**Live demo:** [Career Course Website](https://career-course-new.vercel.app)  

<img width="1920" height="4520" alt="image" src="https://github.com/user-attachments/assets/2baace38-d453-4932-af9b-901b7d7f3be3" />




## Features

- **Browse courses** with search and filters for platform, level, category and minimum rating
- **Course details page** with instructor, duration, rating, price and an Enroll button that opens the course on its original platform
- **Career quiz** —  questions  that return recommended courses from the catalog
- **Authentication** — register and log in with email and password (JWT-based)
- **Admin dashboard** to add, edit and delete courses
- **Static pages:** About, Contact, Privacy Policy and Disclaimer

## Tech Stack

| Layer    | Technology                                                    |
| -------- | ------------------------------------------------------------- |
| Frontend | React 19, Vite, React Router 6, Tailwind CSS 4, Lucide icons |
| Backend  | Node.js, Express 5                                            |
| Database | MongoDB with Mongoose                                         |
| Auth     | JSON Web Tokens (`jsonwebtoken`), password hashing (`bcryptjs`) |
| Hosting  | Vercel (frontend), Render (backend)                           |

## Project Structure

```
CareerCourse-new/
├── .gitignore                      # Ignores local environment files and dependencies
├── README.md                       # Project overview, setup, API, and deployment
├── backend/
│   ├── middleware/
│   │   ├── adminMiddleware.js      # Restricts protected operations to administrators
│   │   └── authMiddleware.js       # Verifies bearer JWTs and sets req.user
│   ├── models/
│   │   ├── Course.js               # Mongoose course schema
│   │   └── User.js                 # Mongoose user schema and role
│   ├── routes/
│   │   ├── authRoutes.js           # Registration and login endpoints
│   │   └── courseRoutes.js         # Course listing, detail, and admin CRUD endpoints
│   ├── .env                        # Local secrets/configuration (ignored by Git; create locally)
│   ├── package.json                # Backend dependencies and npm scripts
│   ├── package-lock.json           # Locked backend dependency versions
│   └── server.js                   # Express setup, route mounting, DB connection, and listener
└── frontend/
    ├── public/
    │   ├── favicon.svg             # Browser tab icon
    │   └── icons.svg               # Static SVG icons
    ├── src/
    │   ├── assets/
    │   │   ├── hero.png            # Landing-page image asset
    │   │   ├── react.svg           # Starter asset
    │   │   └── vite.svg            # Starter asset
    │   ├── components/
    │   │   ├── Footer.jsx          # Shared site footer
    │   │   ├── Navbar.jsx          # Shared navigation and account links
    │   │   ├── ProtectedAdminRoute.jsx # Client-side admin-page access check
    │   │   └── ScrollToTop.jsx     # Resets scroll position on route changes
    │   ├── pages/
    │   │   ├── AdminLogin.jsx      # Administrator login page
    │   │   ├── about.jsx           # About page
    │   │   ├── admindashboard.jsx  # Admin course management dashboard
    │   │   ├── carrerquiz.jsx      # Career quiz and course recommendations
    │   │   ├── contact.jsx         # Contact page
    │   │   ├── course.jsx          # Course catalog and client-side filters
    │   │   ├── coursedetails.jsx   # Course details and enrollment link
    │   │   ├── disclaimer.jsx      # Disclaimer page
    │   │   ├── home.jsx            # Landing page
    │   │   ├── login.jsx           # User login page
    │   │   ├── privacypolicy.jsx   # Privacy policy page
    │   │   └── register.jsx        # User registration page
    │   ├── api.js                  # Builds backend API URLs from VITE_API_URL
    │   ├── App.css                 # App-level styles
    │   ├── App.jsx                 # Route declarations and shared page layout
    │   ├── index.css               # Global styles and Tailwind CSS import
    │   └── main.jsx                # React application entry point
    ├── .env                        # Local frontend environment config (ignored by Git; create locally)
    ├── .gitignore                  # Frontend-specific ignores
    ├── eslint.config.js            # ESLint configuration
    ├── index.html                  # Vite HTML entry document
    ├── package.json                # Frontend dependencies and npm scripts
    ├── package-lock.json           # Locked frontend dependency versions
    ├── README.md                   # Vite starter documentation
    ├── vercel.json                 # Rewrites requests to support client-side routes
    └── vite.config.js              # Vite, React, and Tailwind plugin configuration
```

`node_modules/` and generated build output are not included in this tree. The backend `.env` file is a local-only file and must not be committed; create it using the variable names shown in [Getting Started](#getting-started).

### How the application fits together

The browser loads the React app from `frontend/src/main.jsx`. `App.jsx` uses React Router to select a page and keeps the shared navigation and footer around the routed content. Pages call the Express API directly using `fetch`; the current API base URL is the deployed Render service, as noted in [Getting Started](#getting-started).

The backend starts in `backend/server.js`, connects to MongoDB using Mongoose, and mounts the authentication and course routers under `/api/auth` and `/api/courses`. The auth routes hash passwords when registering and return a signed JWT when logging in. Course reads are public. Course creation, editing, and deletion use the authentication middleware followed by the admin-role middleware. The browser also checks the saved role before displaying the protected admin dashboard, but backend middleware is the authorization boundary for API mutations.

The frontend and backend have separate `package.json` files and are installed and run independently. The frontend has Vite build/lint scripts; the backend currently has a development script but no configured automated test suite.

## Data Models

**Course:** `title`, `instructor`, `platform`, `price`, `rating`, `category`, `duration`, `level`, `image`, `description`, `enrollLink` (plus timestamps)

**User:** `name`, `email` (unique), `password` (hashed), plus timestamps

## API Endpoints

| Method | Endpoint             | Description                                              |
| ------ | -------------------- | -------------------------------------------------------- |
| POST   | `/api/auth/register` | Create a new account                                     |
| POST   | `/api/auth/login`    | Log in; returns a JWT and the user's name                |
| GET    | `/api/courses`       | List courses; supports `search`, `category`, `level` query params |
| GET    | `/api/courses/:id`   | Get a single course                                      |
| POST   | `/api/courses`       | Add a course                                             |
| PUT    | `/api/courses/:id`   | Update a course                                          |
| DELETE | `/api/courses/:id`   | Delete a course                                          |

## Getting Started

### Prerequisites

- Node.js 20.19+ (or 22.12+) and npm
- A MongoDB database (local or [MongoDB Atlas](https://www.mongodb.com/atlas))

### 1. Clone the repository

```bash
git clone 
cd 
```

### 2. Run the backend

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the server:

```bash
npm run dev
```

The API runs at `http://localhost:5000`.

### 3. Run the frontend

```bash
cd frontend
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

> **Note:** The frontend currently calls the deployed API at `https://careercourse-3dj3.onrender.com` directly. To use your local backend, replace that base URL in the frontend `fetch` calls (or move it into an environment variable).

## Deployment

- **Frontend:** import the repo into Vercel and set the root directory to `frontend`.
- **Backend:** deploy `backend` to Render (or any Node host) with the start command `node server.js`, and set the same environment variables as above. Allow the deployed frontend origin in your CORS settings if you restrict it later.

## Contributing

1. Fork the repository
2. Create a branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push the branch: `git push origin feature/your-feature`
5. Open a pull request


## Author

**Yuvraj Katiyar** — [@yuvrajkatiyar](https://github.com/yuvrajkatiyar)
**Mantu Kumar** — 
**Sudeep Kumar** — 
