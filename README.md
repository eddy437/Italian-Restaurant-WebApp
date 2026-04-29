# Fuoco Restaurants

A full-stack restaurant management platform with a customer-facing website (white/cream luxury theme) and an admin CMS panel.

## Tech Stack

| Layer      | Technology                                                      |
|------------|------------------------------------------------------------------|
| Frontend   | React 18 + Vite, Plain CSS (White Theme), React Router, Axios, React Hook Form |
| Backend    | Node.js 18+ + Express.js, MongoDB + Mongoose, JWT Auth (httpOnly cookies), Multer |
| Database   | MongoDB (local or Atlas)                                         |

---

## Project Structure

```
fuoco-restaurants-3/
├── client/                    # React + Vite frontend
│   ├── src/
│   │   ├── components/        # Navbar, Hero, Ticker, MenuSection, MenuCard,
│   │   │   │                  # Ambiance, Locations, Reservation, Footer + admin/
│   │   ├── context/           # AuthContext, MenuContext (category list)
│   │   ├── pages/             # Home.jsx + admin pages
│   │   ├── services/          # API helpers (menuService, bookingService, api)
│   │   └── styles/            # index.css (white theme) + admin.css
│   ├── index.html
│   └── package.json
│
├── server/                    # Node.js + Express backend
│   ├── config/                # db.js (MongoDB connection)
│   ├── controllers/           # menuController, bookingController, authController,
│   │                          # galleryController, subscriberController
│   ├── middleware/            # authMiddleware, errorHandler, csrf, upload
│   ├── models/                # AdminUser, Dish, Booking, Gallery, Subscriber
│   ├── routes/                # auth, menu, bookings, gallery, subscribers
│   ├── uploads/               # Image uploads (auto-created)
│   ├── seed.js                # Seeds admin user + 40+ menu items
│   └── server.js              # Express entry point
│
└── README.md
```

---

## Step-by-Step Setup Guide

### Prerequisites

Make sure you have the following installed on your machine:

- **Node.js v18 or higher** — https://nodejs.org/
- **npm** (comes with Node.js)
- **MongoDB** — either:
  - **Local**: Install from https://www.mongodb.com/try/download/community
  - **Cloud (Atlas)**: Free tier at https://cloud.mongodb.com/

---

### Step 1 — Clone the Repository

```bash
git clone https://github.com/eddy437/fuoco-restaurants-3.git
cd fuoco-restaurants-3
```

---

### Step 2 — Configure the Backend

```bash
cd server
npm install
cp .env.example .env
```

Open `server/.env` and fill in your values:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/fuoco_restaurants
# For MongoDB Atlas, use: mongodb+srv://<user>:<password>@cluster.mongodb.net/fuoco_restaurants

JWT_SECRET=your_strong_jwt_secret_here
JWT_REFRESH_SECRET=your_strong_refresh_secret_here
JWT_EXPIRE=15m
JWT_REFRESH_EXPIRE=7d
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

> **Tip**: Generate strong secrets with:
> ```bash
> node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
> ```

---

### Step 3 — Configure the Frontend

```bash
cd ../client
npm install
cp .env.example .env
```

Open `client/.env` and set:

```env
VITE_API_URL=http://localhost:5000/api
VITE_UPLOADS_URL=http://localhost:5000/uploads
```

---

### Step 4 — Seed the Database

This creates the admin user and populates 40+ menu items across all categories (Caviar, Starters, Salads, Sandwiches, Soups, Small Plates, Pasta, Risotto, Mains, Bar, Coffee, Desserts).

```bash
cd server
node seed.js
```

Expected output:
```
Connected to MongoDB
Admin user created: admin@fuoco.com / admin123
Seeded 40 dishes
Seed complete.
```

> **Admin credentials**
> - Email: `admin@fuoco.com`
> - Password: `admin123`
>
> ⚠️ Change these immediately in production!

---

### Step 5 — Start the Backend Server

```bash
# In the server/ directory
npm run dev
```

You should see:
```
Server running in development mode on port 5000
MongoDB connected: localhost
```

The API is now available at **http://localhost:5000/api**

---

### Step 6 — Start the Frontend

Open a **new terminal window**:

```bash
# In the client/ directory
npm run dev
```

You should see:
```
  VITE v5.x.x  ready in XXXms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

---

### Step 7 — Open in Your Browser

| URL                                     | Description                  |
|-----------------------------------------|------------------------------|
| http://localhost:5173/                  | Customer website (white theme) |
| http://localhost:5173/admin/login       | Admin login page             |
| http://localhost:5000/api/health        | API health check             |
| http://localhost:5000/api/menu          | All menu items (JSON)        |

---

## Production Build

```bash
# Build the frontend for production
cd client
npm run build
# Output goes to client/dist/
```

---

## Features

### Customer Website
- **White / cream luxury theme** — gold (#b8914a), dark brown (#1a1208), Georgia serif headings
- Sticky navigation with smooth-scroll sections
- Hero section with CTA button
- Animated gold ticker bar
- **12 dynamic menu sections** loaded from MongoDB (Caviar · Starters · Salads · Sandwiches · Soups · Small Plates · Pasta · **Risotto** · Mains · Bar · Coffee · Desserts)
- Our Story section with stats
- **Two location cards** — Lahore (Gulberg II) and Islamabad (F-6 Markaz)
- Table reservation booking form with validation
- Newsletter subscription
- WhatsApp floating button
- Fully mobile-responsive

### Admin CMS Panel (`/admin`)
| Route | Description |
|---|---|
| `/admin/dashboard` | Stats overview, recent bookings |
| `/admin/menu` | Full CRUD for menu items, with image upload |
| `/admin/bookings` | View and manage table reservations |
| `/admin/gallery` | Upload and manage restaurant photos |
| `/admin/subscribers` | Newsletter subscriber management |

---

## API Endpoints

### Public (no authentication required)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/menu` | All available dishes |
| `GET` | `/api/menu?category=pasta` | Filter by category |
| `GET` | `/api/menu?featured=true` | Featured dishes only |
| `GET` | `/api/menu/:id` | Single dish by ID |
| `POST` | `/api/bookings` | Create a reservation |
| `POST` | `/api/newsletter/subscribe` | Newsletter signup |
| `GET` | `/api/gallery` | Gallery images |
| `GET` | `/api/health` | API health check |

### Admin (JWT required)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/auth/login` | Admin login |
| `POST` | `/api/auth/refresh` | Refresh access token |
| `POST` | `/api/auth/logout` | Logout |
| `POST` | `/api/admin/menu` | Create dish (multipart) |
| `PUT` | `/api/admin/menu/:id` | Update dish |
| `DELETE` | `/api/admin/menu/:id` | Delete dish |
| `GET` | `/api/admin/bookings` | List all reservations |
| `PATCH` | `/api/admin/bookings/:id/status` | Update booking status |
| `GET` | `/api/admin/subscribers` | List subscribers |
| `POST` | `/api/gallery` | Upload gallery image |
| `DELETE` | `/api/admin/gallery/:id` | Delete gallery image |

---

## Menu Categories

The following categories are supported (in display order):

| Slug | Display Name |
|------|-------------|
| `caviar` | Caviar |
| `starters` | Starters |
| `salads` | Salads |
| `sandwiches` | Sandwiches |
| `soups` | Soups |
| `small-plates` | Small Plates |
| `pasta` | Pasta |
| `risotto` | Risotto |
| `mains` | Mains |
| `bar` | Bar |
| `coffee` | Coffee |
| `desserts` | Desserts |

---

## Locations

| City | Area | Address |
|------|------|---------|
| Lahore | Gulberg II | 15-C, Main Boulevard, Gulberg II, Lahore |
| Islamabad | F-6 Markaz | Shop 7, F-6 Markaz, Super Market, Islamabad |

---

## Environment Variables Reference

### Server (`server/.env`)

| Variable | Required | Description |
|----------|----------|-------------|
| `PORT` | Yes | Port for the Express server (default: 5000) |
| `MONGODB_URI` | Yes | MongoDB connection string |
| `JWT_SECRET` | Yes | Secret for signing access tokens |
| `JWT_REFRESH_SECRET` | Yes | Secret for signing refresh tokens |
| `JWT_EXPIRE` | Yes | Access token expiry (e.g. `15m`) |
| `JWT_REFRESH_EXPIRE` | Yes | Refresh token expiry (e.g. `7d`) |
| `NODE_ENV` | No | `development` or `production` |
| `CLIENT_URL` | No | Frontend origin for CORS (default: `http://localhost:5173`) |

### Client (`client/.env`)

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_API_URL` | Yes | Backend API base URL (e.g. `http://localhost:5000/api`) |
| `VITE_UPLOADS_URL` | No | Uploads base URL for images |

---

## Common Issues & Fixes

### "Cannot connect to MongoDB"
- Ensure `mongod` is running locally: `mongod --dbpath /data/db`
- Or verify your Atlas connection string is correct and your IP is whitelisted.

### "Module not found" errors
- Run `npm install` inside both `server/` and `client/` directories.

### Dishes not showing on frontend
- Run `node seed.js` inside `server/` to populate the database.
- Check the browser console for API errors (ensure backend is running on port 5000).

### Image uploads not working
- The `server/uploads/` directory is created automatically on first run.
- Ensure `server/` has write permissions.

---

## License

MIT — © Fuoco Restaurants
