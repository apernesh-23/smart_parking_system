# 🚗 Smart Parking System

A beginner-friendly full-stack web application built with the MERN stack (MongoDB, Express, React, Node.js) that helps users find and book parking spots with AI-powered recommendations.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [Environment Variables](#environment-variables)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Deployment Guide](#deployment-guide)
- [Project Highlights](#project-highlights)

## ✨ Features

- 🔐 **User Authentication** - Secure registration and login with JWT
- 🗺️ **Google Maps Integration** - Interactive map showing parking locations
- 📍 **Parking Management** - View available parking slots and details
- 📅 **Booking System** - Book parking slots with date, time, and duration
- 🤖 **AI Recommendations** - Get AI-powered parking suggestions based on:
  - Shortest distance
  - Lowest price
  - Most available slots
- 💬 **AI Chat Assistant** - Simple chat interface for parking queries
- 📱 **Responsive Design** - Works on desktop and mobile devices

## 🛠️ Tech Stack

### Frontend
- **React** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **React Router** - Routing
- **Axios** - HTTP client
- **Google Maps API** - Map integration

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## 📁 Project Structure

```
smart_parking_system/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   │   ├── Navbar.jsx
│   │   │   ├── MapComponent.jsx
│   │   │   ├── ParkingCard.jsx
│   │   │   ├── AIChatBox.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/         # Page components
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── ParkingDetails.jsx
│   │   │   ├── BookParking.jsx
│   │   │   └── MyBookings.jsx
│   │   ├── context/       # React Context
│   │   │   └── AuthContext.jsx
│   │   ├── services/      # API services
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/                 # Express backend
│   ├── models/            # MongoDB models
│   │   ├── User.js
│   │   ├── Parking.js
│   │   └── Booking.js
│   ├── routes/            # API routes
│   │   ├── authRoutes.js
│   │   ├── parkingRoutes.js
│   │   ├── bookingRoutes.js
│   │   └── aiRoutes.js
│   ├── controllers/       # Route handlers
│   │   ├── authController.js
│   │   ├── parkingController.js
│   │   ├── bookingController.js
│   │   └── aiController.js
│   ├── middleware/        # Custom middleware
│   │   └── authMiddleware.js
│   ├── server.js          # Entry point
│   ├── seedData.js        # Sample data seeder
│   └── package.json
│
└── README.md
```

## 🚀 Setup Instructions

### Prerequisites

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **MongoDB** - [Download](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free cloud database)
- **Google Maps API Key** - [Get API Key](https://console.cloud.google.com/google/maps-apis)
- **Git** (optional) - For version control

### Step 1: Clone or Download the Project

```bash
# If using Git
git clone <repository-url>
cd smart_parking_system

# Or download and extract the ZIP file
```

### Step 2: Install Backend Dependencies

```bash
cd server
npm install
```

### Step 3: Install Frontend Dependencies

```bash
cd ../client
npm install
```

### Step 4: Set Up Environment Variables

#### Backend (.env file in `server/` folder)

Create a file named `.env` in the `server/` folder:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/smart_parking
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
CLIENT_URL=http://localhost:5173
```

**For MongoDB Atlas (Cloud Database):**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/smart_parking?retryWrites=true&w=majority
```

#### Frontend (.env file in `client/` folder)

Create a file named `.env` in the `client/` folder:

```env
VITE_API_URL=http://localhost:5000/api
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
```

**How to get Google Maps API Key:**
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable "Maps JavaScript API"
4. Create credentials (API Key)
5. Copy the API key to your `.env` file

### Step 5: Seed Sample Data (Optional)

To populate the database with sample parking locations:

```bash
cd server
node seedData.js
```

This will create 6 sample parking locations with different prices and availability.

## 🏃 Running the Application

### Development Mode

**Terminal 1 - Start Backend Server:**
```bash
cd server
npm run dev
```

The server will run on `http://localhost:5000`

**Terminal 2 - Start Frontend Server:**
```bash
cd client
npm run dev
```

The frontend will run on `http://localhost:5173`

### Production Mode

**Build Frontend:**
```bash
cd client
npm run build
```

**Start Backend:**
```bash
cd server
npm start
```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Parking
- `GET /api/parking` - Get all parking locations
- `GET /api/parking/:id` - Get single parking by ID

### Booking
- `POST /api/booking` - Create new booking (requires auth)
- `GET /api/booking/user` - Get user bookings (requires auth)

### AI
- `POST /api/ai/recommend` - Get parking recommendation
- `POST /api/ai/chat` - Chat with AI assistant

## 🌐 Deployment Guide

### Deploy Backend to Render

1. **Create Render Account**
   - Go to [render.com](https://render.com)
   - Sign up for free account

2. **Create Web Service**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Settings:
     - **Name:** smart-parking-server
     - **Environment:** Node
     - **Build Command:** `cd server && npm install`
     - **Start Command:** `cd server && npm start`
     - **Environment Variables:**
       ```
       PORT=10000
       MONGODB_URI=your_mongodb_atlas_uri
       JWT_SECRET=your_secret_key
       CLIENT_URL=https://your-frontend-url.vercel.app
       ```

3. **Get Backend URL**
   - After deployment, copy your backend URL (e.g., `https://smart-parking-server.onrender.com`)

### Deploy Frontend to Vercel

1. **Create Vercel Account**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub

2. **Deploy Project**
   - Click "New Project"
   - Import your repository
   - Settings:
     - **Framework Preset:** Vite
     - **Root Directory:** `client`
     - **Build Command:** `npm run build`
     - **Output Directory:** `dist`
     - **Environment Variables:**
       ```
       VITE_API_URL=https://your-backend-url.onrender.com/api
       VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
       ```

3. **Update Backend CORS**
   - Update `CLIENT_URL` in backend `.env` to your Vercel URL

### Deploy Database to MongoDB Atlas

1. **Create MongoDB Atlas Account**
   - Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
   - Sign up for free (M0 cluster)

2. **Create Cluster**
   - Click "Build a Database"
   - Choose free tier (M0)
   - Select region closest to you

3. **Create Database User**
   - Go to "Database Access"
   - Create new user with username and password

4. **Whitelist IP Address**
   - Go to "Network Access"
   - Add IP address (0.0.0.0/0 for all IPs - development only)

5. **Get Connection String**
   - Go to "Database" → "Connect"
   - Choose "Connect your application"
   - Copy connection string
   - Replace `<password>` with your database user password

## 🎯 Project Highlights

### For Freshers/Resume

This project demonstrates:

✅ **Full-Stack Development** - Complete MERN stack application
✅ **RESTful API Design** - Well-structured backend APIs
✅ **Authentication & Authorization** - JWT-based secure authentication
✅ **Database Design** - MongoDB schema design and relationships
✅ **Third-Party Integration** - Google Maps API integration
✅ **AI Features** - Rule-based recommendation system
✅ **Responsive UI** - Modern, mobile-friendly design
✅ **Code Quality** - Well-commented, beginner-friendly code
✅ **Deployment Ready** - Can be deployed to production

### Learning Outcomes

- Understanding of MERN stack architecture
- REST API development
- JWT authentication flow
- MongoDB database operations
- React hooks and context API
- Google Maps integration
- Responsive web design
- Environment variable management
- Deployment process

## 📝 Notes

- This is a beginner-friendly project with simple, easy-to-understand code
- All code is well-commented for learning purposes
- Uses mock/sample data for demonstration
- AI features use simple rule-based logic (not complex ML)
- Suitable for portfolio/resume projects

## 🤝 Contributing

Feel free to fork this project and add your own features:
- Payment integration
- Real-time parking availability
- Email notifications
- Parking reviews and ratings
- Advanced AI recommendations

## 📄 License

This project is open source and available for educational purposes.

## 🆘 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Make sure MongoDB is running locally, or
   - Check MongoDB Atlas connection string

2. **Google Maps Not Loading**
   - Verify API key is correct
   - Check if Maps JavaScript API is enabled
   - Verify API key restrictions

3. **CORS Error**
   - Check `CLIENT_URL` in backend `.env`
   - Ensure frontend URL matches exactly

4. **Port Already in Use**
   - Change `PORT` in backend `.env`
   - Or kill the process using the port

## 📧 Support

For questions or issues, please check the code comments or create an issue in the repository.

---

**Happy Coding! 🚀**
