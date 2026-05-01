# 🌱 ZeroHunger — Share Food, Change Lives

A full-stack web application connecting food donors with people in need. Built with React, Node.js, Express, and MongoDB.

---

## 📁 Project Structure

```
zero-hunger/
├── client/                  # React frontend
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── components/      # Reusable components
│       │   ├── Navbar.js/css
│       │   ├── Footer.js/css
│       │   ├── FoodCard.js/css
│       │   ├── StatsCounter.js/css
│       │   └── ProtectedRoute.js
│       ├── context/
│       │   └── AuthContext.js
│       ├── pages/
│       │   ├── Home.js/css
│       │   ├── About.js/css
│       │   ├── DonateFood.js/css
│       │   ├── FindFood.js/css
│       │   ├── FoodDetail.js/css
│       │   ├── Volunteer.js/css
│       │   ├── Contact.js/css
│       │   ├── Login.js
│       │   ├── Register.js
│       │   ├── Auth.css
│       │   └── Dashboard.js/css
│       ├── utils/
│       │   └── api.js
│       ├── App.js
│       ├── index.js
│       └── index.css
│
└── server/                  # Node.js backend
    ├── controllers/
    │   ├── authController.js
    │   ├── foodController.js
    │   ├── requestController.js
    │   ├── userController.js
    │   └── statsController.js
    ├── middleware/
    │   └── auth.js
    ├── models/
    │   ├── User.js
    │   ├── Food.js
    │   └── Request.js
    ├── routes/
    │   ├── auth.js
    │   ├── users.js
    │   ├── food.js
    │   ├── requests.js
    │   └── stats.js
    ├── .env.example
    ├── package.json
    └── server.js
```

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js v18+
- MongoDB (local or MongoDB Atlas)
- npm or yarn

---

### 1. Clone & Install

```bash
# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

---

### 2. Configure Environment Variables

```bash
# In the server directory, create .env from the example
cd server
cp .env.example .env
```

Edit `server/.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/zero-hunger
JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRE=7d
NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

---

### 3. Run the Application

**Start the backend:**
```bash
cd server
npm run dev        # Development with nodemon
# or
npm start          # Production
```

**Start the frontend (in a new terminal):**
```bash
cd client
npm start
```

The app will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Register new user | Public |
| POST | `/api/auth/login` | Login user | Public |
| GET | `/api/auth/me` | Get current user | Private |

### Food
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/food` | Get all available food | Public |
| POST | `/api/food` | Add food donation | Private |
| GET | `/api/food/:id` | Get food by ID | Public |
| DELETE | `/api/food/:id` | Delete food item | Private |
| GET | `/api/food/my/donations` | Get my donations | Private |

### Requests
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/request` | Create food request | Private |
| PUT | `/api/request/:id/accept` | Accept request | Private (donor) |
| PUT | `/api/request/:id/reject` | Reject request | Private (donor) |
| GET | `/api/request/my` | Get my requests | Private |
| GET | `/api/request/incoming` | Get incoming requests | Private |

### Users
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/users` | Get all users | Admin |
| GET | `/api/users/dashboard` | Get dashboard stats | Private |
| PUT | `/api/users/profile` | Update profile | Private |

### Stats
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/stats` | Get platform stats | Public |

---

## 🎨 Features

### Frontend
- ✅ Responsive design (mobile + desktop)
- ✅ Professional NGO-style UI (green, white, orange)
- ✅ Animated hero section with floating cards
- ✅ Animated stats counter
- ✅ Food listing cards with filters & pagination
- ✅ Protected routes (JWT-based)
- ✅ Role-based dashboard (donor/receiver/volunteer)
- ✅ Toast notifications
- ✅ Form validation

### Backend
- ✅ JWT authentication
- ✅ Role-based authorization
- ✅ Input validation (express-validator)
- ✅ Password hashing (bcryptjs)
- ✅ Auto-expire food items
- ✅ Search & filter by location/category
- ✅ Pagination
- ✅ Global error handling

---

## 👥 User Roles

| Role | Capabilities |
|------|-------------|
| **Donor** | List food donations, manage listings, accept/reject requests |
| **Receiver** | Browse food, request food items, track requests |
| **Volunteer** | Browse available food, help coordinate |
| **Admin** | View all users (admin panel) |

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Axios |
| Styling | Custom CSS (no framework) |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Auth | JWT, bcryptjs |
| Validation | express-validator |
| Notifications | react-toastify |

---

## 🌍 Supporting UN SDG #2: Zero Hunger
