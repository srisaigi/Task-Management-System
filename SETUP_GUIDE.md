# Running the Application

## Quick Start

### 1. Install Dependencies

#### Backend
```bash
cd backend
npm install
```

#### Frontend
```bash
cd frontend
npm install
```

### 2. Setup Environment Variables

#### Backend (.env)
```bash
cd backend
cp .env.example .env
# Edit .env with your configuration
```

#### Frontend (.env.local)
```bash
cd frontend
cp .env.example .env.local
# Keep defaults or customize API URLs
```

### 3. Start Services

#### MongoDB
```bash
# Windows with MongoDB installed
mongod

# Or use MongoDB Atlas (cloud)
# Update MONGODB_URI in backend/.env
```

#### Redis (Optional)
```bash
# Windows
redis-server

# Or omit for in-memory caching
```

### 4. Start Backend Server

```bash
cd backend
npm run dev
```

Expected output:
```
Server running on port 5000
MongoDB Connected: localhost:27017
Redis client connected
```

### 5. Start Frontend Server

```bash
cd frontend
npm run dev
```

Expected output:
```
> ready - started server on 0.0.0.0:3000, url: http://localhost:3000
```

### 6. Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api
- Health Check: http://localhost:5000/health

## Default Test Credentials

After registration:
- Email: test@example.com
- Password: password123

## Workflow

1. **Register/Login** → Create account or sign in
2. **Create Team** → Organize your workspace
3. **Create Project** → Start a project within team
4. **Add Members** → Invite team members
5. **Create Sprint** → Plan iterations
6. **Create Tasks** → Define work items
7. **Drag Tasks** → Move through workflow
8. **Collaborate** → Comment and update in real-time

## Common Issues & Solutions

### MongoDB Connection Error
```
Error: connect ECONNREFUSED
```
**Solution**: Start MongoDB service
```bash
# Windows
mongod

# Or use MongoDB Atlas cloud version
```

### Redis Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:6379
```
**Solution**: Redis is optional. Backend will use in-memory cache.
```bash
# Optional: Start Redis
redis-server
```

### Port Already in Use
```
Error: listen EADDRINUSE :::5000
```
**Solution**: Change port in backend/.env
```env
PORT=5001
```

### CORS Issues
**Solution**: Verify frontend URL in backend/.env
```env
CORS_ORIGIN=http://localhost:3000
```

### Token Expired
- Automatic refresh happens silently
- Manual login required if refresh token expired
- Clear localStorage and login again if issues persist

## Database Seeding (Optional)

Create `backend/src/seed.js`:

```javascript
import mongoose from 'mongoose';
import User from './models/User.js';
import Team from './models/Team.js';
import connectDB from './config/database.js';

async function seed() {
  await connectDB();

  // Create test user
  const user = new User({
    email: 'test@example.com',
    password: 'password123',
    firstName: 'Test',
    lastName: 'User',
    role: 'admin',
    isVerified: true,
  });
  await user.save();

  // Create test team
  const team = new Team({
    name: 'Test Team',
    ownerId: user._id,
    members: [{ userId: user._id, role: 'admin' }],
  });
  await team.save();

  console.log('Database seeded successfully');
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seeding failed:', err);
  process.exit(1);
});
```

Run: `node src/seed.js`

## Development Workflow

### Frontend Development
```bash
cd frontend
npm run dev
# Make changes, browser auto-refreshes
```

### Backend Development
```bash
cd backend
npm run dev
# Nodemon auto-restarts on file changes
```

### Creating New Features

1. **Database**: Add model if needed
2. **Backend**: Create controller and routes
3. **API**: Test with Postman/Insomnia
4. **Frontend**: Create components and pages
5. **Real-time**: Add Socket.IO handlers if needed
6. **Testing**: Verify end-to-end flow

## Debugging

### Backend Logging
```javascript
console.log('Debug:', data);
// Or use proper logger in production
```

### Frontend Debugging
- Redux DevTools: Inspect state changes
- React DevTools: Component tree inspection
- Network tab: API request/response inspection
- WebSocket tab: Real-time event monitoring

### Browser Console
```javascript
// Check token
localStorage.getItem('token')

// Check Redux state
store.getState()

// Test API call
fetch('http://localhost:5000/api/auth/me', {
  headers: {
    'Authorization': `Bearer ${localStorage.getItem('token')}`
  }
})
```

## Production Build

### Frontend
```bash
cd frontend
npm run build
npm start
```

### Backend
```bash
cd backend
NODE_ENV=production npm start
```

## Docker Compose (Optional)

Create `docker-compose.yml`:

```yaml
version: '3.8'

services:
  mongodb:
    image: mongo:latest
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db

  redis:
    image: redis:latest
    ports:
      - "6379:6379"

  backend:
    build: ./backend
    ports:
      - "5000:5000"
    depends_on:
      - mongodb
      - redis
    environment:
      MONGODB_URI: mongodb://mongodb:27017/task-management
      REDIS_URL: redis://redis:6379

  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    depends_on:
      - backend

volumes:
  mongo_data:
```

Run: `docker-compose up`

## Support & Resources

- **Next.js**: https://nextjs.org/docs
- **Express**: https://expressjs.com
- **MongoDB**: https://docs.mongodb.com
- **Redux**: https://redux.js.org
- **Socket.IO**: https://socket.io/docs

