# Backend Development Guide

## Getting Started

### Environment Variables

```env
# Server
NODE_ENV=development
PORT=5000

# Database
MONGODB_URI=mongodb://localhost:27017/task-management

# JWT Authentication
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRY=7d
REFRESH_TOKEN_SECRET=your_refresh_token_secret
REFRESH_TOKEN_EXPIRY=30d

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
CALLBACK_URL=http://localhost:3000/api/auth/google/callback

# CORS
CORS_ORIGIN=http://localhost:3000

# Redis (optional)
REDIS_URL=redis://localhost:6379

# Rate Limiting
RATE_LIMIT_WINDOW_MS=15000
RATE_LIMIT_MAX_REQUESTS=100

# Email (optional)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
```

## Database Models

### User
- Email, password, OAuth IDs
- First/last name, avatar
- Role-based access (admin, manager, user, viewer)
- Settings (notifications, theme, language)
- Activity log

### Team
- Name, description, logo
- Owner and members with roles
- Settings (public, guests allowed)

### Project
- Name, key, description
- Owner, team, members
- Status (active, archived, planning)
- Issue types, settings
- Metadata (task counts, sprints)

### Sprint
- Name, dates, goal
- Status (planning, active, completed)
- Velocity and burndown data
- Retrospective notes

### Task
- Title, description, key
- Type, priority, status
- Assigned user, watchers
- Story points, time estimates
- Comments, attachments
- Links to other tasks
- Activity log with change history

## API Response Format

### Success Response
```json
{
  "message": "Operation successful",
  "data": {
    // ... response data
  }
}
```

### Error Response
```json
{
  "message": "Error description",
  "error": "error details"
}
```

## Middleware

### Authentication
- JWT verification
- User context injection
- Automatic token refresh

### Rate Limiting
- Auth endpoints: 5 requests per 15 minutes
- API endpoints: 100 requests per 15 seconds
- Create endpoints: 30 requests per minute

### Validation
- Input validation using express-validator
- Automatic error handling
- Sanitization

## Caching Strategy

### Cached Endpoints
- `projects:*` - Expires in 1 hour
- `project:{id}` - Expires in 30 minutes
- `tasks:*` - Expires in 10 minutes
- `task:{id}` - Expires in 10 minutes
- `sprints:*` - Expires in 30 minutes
- `teams:*` - Expires in 1 hour

### Cache Invalidation
- Automatic on create/update/delete
- Pattern-based deletion for related items

## Database Indexing

### Optimized Queries
- User: `email` (unique), `createdAt`
- Project: `ownerId`, `teamId`, `status`
- Task: `projectId`, `sprintId`, `assignedTo`, `status`, `priority`
- Sprint: `projectId`, `status`

## Error Handling

### Status Codes
- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 500: Server Error

## Testing

```bash
npm test
npm run test:watch
npm run test:coverage
```

## Deployment

### Production Checklist
- [ ] Set NODE_ENV=production
- [ ] Update JWT_SECRET with strong key
- [ ] Configure MongoDB Atlas
- [ ] Set up Redis cloud
- [ ] Configure CORS origins
- [ ] Set up email service
- [ ] Enable HTTPS
- [ ] Set up monitoring/logging

