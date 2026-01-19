# ⚡ Quick Reference Guide

## Common Commands

### Backend (Server)

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Run in development mode (with auto-reload)
npm run dev

# Run in production mode
npm start

# Seed sample data
node seedData.js
```

### Frontend (Client)

```bash
# Navigate to client directory
cd client

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Environment Variables

### Backend (.env in `server/` folder)

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/smart_parking
JWT_SECRET=your_secret_key_here
CLIENT_URL=http://localhost:5173
```

### Frontend (.env in `client/` folder)

```env
VITE_API_URL=http://localhost:5000/api
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

## API Endpoints Quick Reference

### Authentication
```
POST /api/auth/register
POST /api/auth/login
```

### Parking
```
GET  /api/parking
GET  /api/parking/:id
```

### Booking (Requires Auth)
```
POST /api/booking
GET  /api/booking/user
```

### AI
```
POST /api/ai/recommend
POST /api/ai/chat
```

## Default URLs

- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:5000
- **API Health:** http://localhost:5000/api/health

## Common Tasks

### Reset Database
```bash
# Delete all data and reseed
cd server
node seedData.js
```

### Check MongoDB Connection
```bash
# If using local MongoDB
mongosh
use smart_parking
db.parkings.find()
```

### View Logs
- Backend logs appear in terminal where `npm run dev` is running
- Frontend logs appear in browser console (F12)

## Troubleshooting Quick Fixes

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill
```

### MongoDB Not Running
```bash
# Start MongoDB service
# Windows: Check Services
# Mac: brew services start mongodb-community
# Linux: sudo systemctl start mongod
```

### Clear Node Modules
```bash
# Delete and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Clear Browser Cache
- Press `Ctrl+Shift+R` (Windows/Linux)
- Press `Cmd+Shift+R` (Mac)

## File Locations

### Important Files
- **Backend Entry:** `server/server.js`
- **Frontend Entry:** `client/src/main.jsx`
- **Routes:** `server/routes/`
- **Components:** `client/src/components/`
- **Pages:** `client/src/pages/`

### Configuration Files
- **Backend Config:** `server/.env`
- **Frontend Config:** `client/.env`
- **Package Files:** `package.json` in both folders

## Development Tips

1. **Always run backend before frontend**
2. **Check environment variables are set**
3. **Use browser DevTools for debugging**
4. **Check terminal for backend errors**
5. **Verify MongoDB is running**
6. **Test API endpoints with Postman/Thunder Client**

## Testing Checklist

- [ ] Backend server starts without errors
- [ ] Frontend server starts without errors
- [ ] Can register new user
- [ ] Can login with credentials
- [ ] Parking locations load
- [ ] Map displays correctly
- [ ] Can view parking details
- [ ] Can create booking
- [ ] Can view bookings
- [ ] AI recommendations work
- [ ] AI chat works

---

**Need Help?** Check README.md or SETUP.md for detailed instructions.
