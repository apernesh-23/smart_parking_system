# 🚀 Quick Setup Guide

## Step-by-Step Setup Instructions

### 1. Install Prerequisites

**Node.js:**
- Download from [nodejs.org](https://nodejs.org/)
- Install version 16 or higher
- Verify installation: `node --version`

**MongoDB:**
- **Option A (Local):** Download from [mongodb.com](https://www.mongodb.com/try/download/community)
- **Option B (Cloud - Recommended):** Use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free)

### 2. Project Setup

```bash
# Navigate to project directory
cd smart_parking_system

# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### 3. Environment Configuration

#### Backend Configuration

Create `server/.env` file:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/smart_parking
JWT_SECRET=my_super_secret_jwt_key_12345
CLIENT_URL=http://localhost:5173
```

**For MongoDB Atlas:**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/smart_parking?retryWrites=true&w=majority
```

#### Frontend Configuration

Create `client/.env` file:

```env
VITE_API_URL=http://localhost:5000/api
VITE_GOOGLE_MAPS_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

**Get Google Maps API Key:**
1. Visit [Google Cloud Console](https://console.cloud.google.com/)
2. Create new project
3. Enable "Maps JavaScript API"
4. Create API Key
5. Copy to `.env` file

### 4. Seed Database (Optional)

```bash
cd server
node seedData.js
```

This creates 6 sample parking locations.

### 5. Run the Application

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

### 6. Access the Application

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000/api

### 7. Test the Application

1. Register a new account
2. Login with your credentials
3. Browse parking locations on the map
4. Click on a parking to view details
5. Book a parking slot
6. Try AI recommendations
7. Chat with AI assistant

## 🎉 You're All Set!

The application should now be running. Check the console for any errors.
