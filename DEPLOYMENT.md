# 🌐 Deployment Guide

This guide will help you deploy the Smart Parking System to production.

## Prerequisites

- GitHub account
- Render account (for backend)
- Vercel account (for frontend)
- MongoDB Atlas account (for database)

## Step 1: Deploy Database (MongoDB Atlas)

### 1.1 Create MongoDB Atlas Account

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for free account
3. Verify your email

### 1.2 Create Cluster

1. Click "Build a Database"
2. Choose **FREE** (M0) tier
3. Select cloud provider (AWS recommended)
4. Choose region closest to you
5. Click "Create"

### 1.3 Create Database User

1. Go to "Database Access" in left sidebar
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Enter username and password (save these!)
5. Set privileges to "Atlas admin"
6. Click "Add User"

### 1.4 Configure Network Access

1. Go to "Network Access" in left sidebar
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (0.0.0.0/0)
   - **Note:** For production, use specific IPs
4. Click "Confirm"

### 1.5 Get Connection String

1. Go to "Database" → "Connect"
2. Click "Connect your application"
3. Choose "Node.js" and latest version
4. Copy connection string
5. Replace `<password>` with your database user password
6. Replace `<dbname>` with `smart_parking`

**Example:**
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/smart_parking?retryWrites=true&w=majority
```

## Step 2: Deploy Backend (Render)

### 2.1 Prepare Backend

1. Push your code to GitHub repository
2. Make sure `server/package.json` has:
   ```json
   "scripts": {
     "start": "node server.js"
   }
   ```

### 2.2 Create Render Web Service

1. Go to [render.com](https://render.com)
2. Sign up/login with GitHub
3. Click "New +" → "Web Service"
4. Connect your GitHub repository
5. Select the repository

### 2.3 Configure Service

**Basic Settings:**
- **Name:** smart-parking-server
- **Environment:** Node
- **Region:** Choose closest to you
- **Branch:** main (or your default branch)
- **Root Directory:** server
- **Build Command:** `npm install`
- **Start Command:** `npm start`

**Environment Variables:**
Add these in Render dashboard:

```
PORT=10000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/smart_parking?retryWrites=true&w=majority
JWT_SECRET=your_very_long_random_secret_key_here
CLIENT_URL=https://your-frontend-url.vercel.app
```

**Note:** Replace:
- `MONGODB_URI` with your Atlas connection string
- `JWT_SECRET` with a long random string
- `CLIENT_URL` with your Vercel URL (we'll get this in next step)

### 2.4 Deploy

1. Click "Create Web Service"
2. Wait for deployment (5-10 minutes)
3. Copy your backend URL (e.g., `https://smart-parking-server.onrender.com`)

## Step 3: Deploy Frontend (Vercel)

### 3.1 Prepare Frontend

1. Make sure your code is on GitHub
2. Update `client/.env.example` if needed

### 3.2 Create Vercel Project

1. Go to [vercel.com](https://vercel.com)
2. Sign up/login with GitHub
3. Click "Add New..." → "Project"
4. Import your GitHub repository

### 3.3 Configure Project

**Project Settings:**
- **Framework Preset:** Vite
- **Root Directory:** `client`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install`

**Environment Variables:**
Add these in Vercel dashboard:

```
VITE_API_URL=https://smart-parking-server.onrender.com/api
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

**Note:** Replace:
- `VITE_API_URL` with your Render backend URL + `/api`
- `VITE_GOOGLE_MAPS_API_KEY` with your Google Maps API key

### 3.4 Deploy

1. Click "Deploy"
2. Wait for deployment (2-5 minutes)
3. Copy your frontend URL (e.g., `https://smart-parking.vercel.app`)

## Step 4: Update Backend CORS

1. Go back to Render dashboard
2. Go to your backend service
3. Click "Environment"
4. Update `CLIENT_URL` to your Vercel URL:
   ```
   CLIENT_URL=https://smart-parking.vercel.app
   ```
5. Save changes (will auto-redeploy)

## Step 5: Configure Google Maps API

### 5.1 Restrict API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Go to "APIs & Services" → "Credentials"
3. Click on your API key
4. Under "Application restrictions":
   - Select "HTTP referrers (web sites)"
   - Add your Vercel URL: `https://your-app.vercel.app/*`
5. Under "API restrictions":
   - Select "Restrict key"
   - Select "Maps JavaScript API"
6. Click "Save"

## Step 6: Test Deployment

1. Visit your Vercel frontend URL
2. Try registering a new user
3. Test all features:
   - Login/Register
   - View parking locations
   - Book parking
   - AI recommendations
   - AI chat

## Troubleshooting

### Backend Issues

**MongoDB Connection Error:**
- Check MongoDB Atlas connection string
- Verify network access allows Render IPs
- Check database user credentials

**CORS Error:**
- Verify `CLIENT_URL` matches your Vercel URL exactly
- Check for trailing slashes

**Port Error:**
- Render uses port from `PORT` env variable
- Don't hardcode port in code

### Frontend Issues

**API Calls Failing:**
- Check `VITE_API_URL` is correct
- Verify backend is running
- Check browser console for errors

**Google Maps Not Loading:**
- Verify API key is correct
- Check API key restrictions
- Ensure Maps JavaScript API is enabled

### Database Issues

**Connection Timeout:**
- Check MongoDB Atlas cluster is running
- Verify network access settings
- Check connection string format

## Post-Deployment Checklist

- [ ] Backend deployed and accessible
- [ ] Frontend deployed and accessible
- [ ] Database connected
- [ ] Environment variables set correctly
- [ ] CORS configured
- [ ] Google Maps API key configured
- [ ] User registration works
- [ ] User login works
- [ ] Parking locations load
- [ ] Booking works
- [ ] AI features work

## Cost Estimation

**Free Tier (Suitable for Portfolio):**
- MongoDB Atlas: Free (M0 cluster)
- Render: Free (with limitations)
- Vercel: Free (for personal projects)
- Google Maps: $200 free credit/month

**Total Cost: $0/month** (for small projects)

## Next Steps

- Set up custom domain (optional)
- Configure SSL certificates (automatic with Vercel/Render)
- Set up monitoring and logging
- Configure backups for database
- Add error tracking (Sentry, etc.)

---

**Congratulations! Your app is now live! 🎉**
