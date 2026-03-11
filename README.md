# Task Management System - Enterprise Team Collaboration Platform

A comprehensive Jira-like SaaS platform built with the MERN stack (MongoDB, Express, React/Next.js, Node.js) featuring real-time collaboration, advanced task management, and team workflows.

## Tech Stack

### Backend
- **Node.js & Express**: Fast, scalable server framework
- **MongoDB**: Document-based NoSQL database with indexing
- **Socket.IO**: Real-time bidirectional communication
- **JWT & OAuth**: Secure authentication methods
- **Redis**: Caching and performance optimization
- **Rate Limiting & Helmet**: Security best practices

### Frontend
- **Next.js 14**: React framework with App Router
- **Redux Toolkit**: Global state management
- **Redux-Persist**: Persistent state storage
- **Socket.IO Client**: Real-time updates
- **Tailwind CSS**: Modern responsive styling
- **Drag & Drop**: DnD Kit for task reordering

## Features

### Core Features
✅ **User Management**
- JWT and OAuth 2.0 authentication
- Role-based access control (Admin, Manager, User, Viewer)
- User profiles and settings
- Activity logging

✅ **Project Management**
- Create and manage multiple projects
- Team-based project organization
- Project visibility settings (Private, Internal, Public)
- Member roles and permissions
- Issue type customization

✅ **Task Management**
- Full CRUD operations for tasks
- Task types: Bug, Feature, Task, Improvement, Documentation
- Priority levels: Lowest to Highest
- Status workflow: Todo → In Progress → In Review → Done → Blocked
- Story points and time estimation
- Task comments and attachments
- Watchers and mentions
- Task linking (blocks, relates to, duplicates)

✅ **Sprint Management**
- Create and manage sprints
- Sprint planning and execution
- Sprint status tracking
- Burndown charts
- Velocity calculation
- Sprint retrospectives
- Auto-move incomplete tasks to backlog

✅ **Real-time Collaboration**
- Live task updates across team
- Real-time comments and mentions
- Presence awareness (who's viewing what)
- Typing indicators
- Instant notifications
- Collaborative workspace

✅ **Team Management**
- Create teams and invite members
- Manage team roles and permissions
- Team settings and preferences
- Member activity tracking

### Advanced Features
- **Drag-and-Drop**: Intuitive task board with Kanban workflow
- **Caching**: Redis-backed cache for better performance
- **API Rate Limiting**: Protect backend from abuse
- **Database Indexing**: Optimized queries for fast retrieval
- **Error Handling**: Comprehensive error management
- **Data Validation**: Input validation on frontend and backend

## Project Structure

```
task-management-system/
├── backend/
│   ├── src/
│   │   ├── config/          # Database, Redis, Passport configs
│   │   ├── models/          # MongoDB schemas
│   │   ├── controllers/     # Route logic
│   │   ├── routes/          # API endpoints
│   │   ├── middleware/      # Auth, validation, rate limiting
│   │   ├── services/        # Business logic
│   │   ├── websocket/       # Socket.IO handlers
│   │   ├── utils/           # Helper functions
│   │   └── server.js        # Express app setup
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── app/             # Next.js app router
│   │   ├── pages/           # Page components
│   │   ├── components/      # Reusable components
│   │   ├── redux/
│   │   │   ├── slices/      # Redux slices
│   │   │   └── store.js     # Redux store
│   │   ├── services/        # API and Socket clients
│   │   ├── utils/           # Helper functions
│   │   └── styles/          # Global styles
│   ├── public/              # Static assets
│   ├── package.json
│   ├── tailwind.config.js
│   ├── next.config.js
│   └── .env.example
│
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js 16+
- MongoDB 4.4+
- Redis 6.0+ (optional, falls back to in-memory cache)
- npm or yarn

### Backend Setup

```bash
cd backend
npm install

# Create .env file
cp .env.example .env

# Configure your MongoDB and Redis URLs in .env
# Update JWT_SECRET and other environment variables

npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install

# Create .env.local file
cp .env.example .env.local

# Update API URLs to match your backend
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SOCKET_URL=http://localhost:5000

npm run dev
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `POST /api/auth/refresh-token` - Refresh access token
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update user profile

### Projects
- `GET /api/projects` - List projects
- `POST /api/projects` - Create project
- `GET /api/projects/:projectId` - Get project details
- `PUT /api/projects/:projectId` - Update project
- `DELETE /api/projects/:projectId` - Delete project
- `POST /api/projects/:projectId/members` - Add member
- `DELETE /api/projects/:projectId/members/:userId` - Remove member

### Tasks
- `GET /api/tasks` - List tasks
- `POST /api/tasks` - Create task
- `GET /api/tasks/:taskId` - Get task details
- `PUT /api/tasks/:taskId` - Update task
- `PATCH /api/tasks/:taskId/status` - Update task status
- `DELETE /api/tasks/:taskId` - Delete task
- `POST /api/tasks/:taskId/comments` - Add comment
- `POST /api/tasks/:taskId/watchers` - Add watcher

### Sprints
- `GET /api/sprints` - List sprints
- `POST /api/sprints` - Create sprint
- `GET /api/sprints/:sprintId` - Get sprint details
- `PUT /api/sprints/:sprintId` - Update sprint
- `POST /api/sprints/:sprintId/start` - Start sprint
- `POST /api/sprints/:sprintId/complete` - Complete sprint
- `GET /api/sprints/:sprintId/burndown` - Get burndown chart

### Teams
- `GET /api/teams` - List teams
- `POST /api/teams` - Create team
- `GET /api/teams/:teamId` - Get team details
- `PUT /api/teams/:teamId` - Update team
- `POST /api/teams/:teamId/members` - Add member
- `DELETE /api/teams/:teamId/members/:userId` - Remove member
- `PUT /api/teams/:teamId/members/:userId/role` - Update member role

## WebSocket Events

### Client → Server
- `join-project` - Join project room for real-time updates
- `leave-project` - Leave project room
- `task-updated` - Emit task update
- `task-status-change` - Update task status
- `task-created` - Create new task
- `task-deleted` - Delete task
- `comment-added` - Add comment to task
- `join-task` - Join task room for collaboration
- `leave-task` - Leave task room

### Server → Client
- `task-update` - Receive task updates
- `task-status-changed` - Receive status changes
- `new-task` - Receive new task creation
- `task-removed` - Receive task deletion
- `new-comment` - Receive new comment
- `user-joined` - User joined project
- `user-left` - User left project
- `user-viewing-task` - User is viewing task
- `user-left-task` - User stopped viewing task

## Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcryptjs for secure password storage
- **Rate Limiting**: Prevent brute force and DDoS attacks
- **CORS**: Cross-origin resource sharing configuration
- **Helmet**: Security headers for Express
- **Input Validation**: express-validator for input sanitization
- **Role-Based Access**: Authorization middleware
- **Secure Headers**: CSP, X-Frame-Options, etc.

## Performance Optimizations

- **Database Indexing**: Compound indexes on frequently queried fields
- **Redis Caching**: Cache project, task, and sprint data
- **Query Optimization**: Lean queries, population limits
- **Compression**: GZIP compression for responses
- **Pagination**: Limit result sets
- **Debouncing**: Frontend update debouncing
- **WebSocket Rooms**: Efficient real-time message broadcasting

## State Management (Redux)

```javascript
// Redux slices
- authSlice       // User authentication state
- projectSlice    // Projects and current project
- taskSlice       // Tasks, filters, and display mode
- sprintSlice     // Sprints and burndown data
- teamSlice       // Teams state

// Redux-Persist
- Only auth slice is persisted
- Automatic token refresh on app reload
```

## Development Guidelines

### Code Style
- Use functional components with hooks
- Use Redux for global state
- Keep components small and focused
- Use descriptive names for functions and variables
- Add JSDoc comments for complex logic

### Adding New Features
1. Create Redux slice for state
2. Create API service methods
3. Create components
4. Create pages/routes
5. Add WebSocket handlers if needed
6. Update tests

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check connection string in .env
- Verify network access

### Redis Connection Issues
- Redis is optional, app will use in-memory cache
- Check Redis URL if using custom setup
- Monitor Redis logs

### Socket.IO Connection Issues
- Verify CORS settings match frontend URL
- Check token validity
- Ensure backend is running

### Frontend Build Issues
- Clear .next folder: `rm -rf .next`
- Reinstall dependencies: `npm install`
- Check Node version compatibility

## Performance Benchmarks

- Task creation: < 500ms
- Task update: < 300ms
- Real-time updates: < 100ms (WebSocket)
- Page load: < 2s (with caching)
- API response: < 200ms (average)

## Future Enhancements

- [ ] Advanced reporting and analytics
- [ ] Integration with GitHub/GitLab
- [ ] Mobile app (React Native)
- [ ] Automation and workflows
- [ ] Advanced search and filtering
- [ ] Custom fields and workflows
- [ ] Time tracking integration
- [ ] Slack/Teams integration
- [ ] Version history and rollback
- [ ] Advanced permission system

## License

This project is licensed under the MIT License.

## Support

For issues, features requests, or contributions, please create an issue or pull request.

---

**Built with ❤️ for enterprise teams**
