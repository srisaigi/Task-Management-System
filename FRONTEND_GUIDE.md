# Frontend Development Guide

## Project Structure

```
src/
├── app/              # Next.js 14 App Router
├── pages/            # Route pages
├── components/       # Reusable React components
├── redux/
│   ├── slices/       # Redux state slices
│   └── store.js      # Redux store configuration
├── services/
│   ├── api.js        # API client methods
│   ├── apiClient.js  # Axios instance
│   └── socket.js     # WebSocket client
├── utils/            # Helper functions
├── hooks/            # Custom React hooks
└── styles/           # Global CSS and Tailwind
```

## Redux State Structure

```javascript
{
  auth: {
    user: { ... },
    token: "jwt_token",
    refreshToken: "refresh_token",
    isAuthenticated: true,
    isLoading: false,
    error: null
  },
  projects: {
    projects: [ ... ],
    currentProject: { ... },
    isLoading: false,
    error: null,
    filter: { status: "active", teamId: "..." }
  },
  tasks: {
    tasks: [ ... ],
    currentTask: { ... },
    isLoading: false,
    error: null,
    filter: { status: null, priority: null, ... },
    displayMode: "board" // "board", "list", "calendar"
  },
  sprints: {
    sprints: [ ... ],
    currentSprint: { ... },
    isLoading: false,
    error: null,
    burndownData: { ... }
  },
  teams: {
    teams: [ ... ],
    currentTeam: { ... },
    isLoading: false,
    error: null
  }
}
```

## Key Components

### Navbar
- Navigation menu
- User profile display
- Responsive mobile menu

### TaskCard
- Task summary display
- Priority and status badges
- Comments, watchers, attachments indicators
- Drag-and-drop support

### TaskBoard
- Kanban board with drag-and-drop
- Status columns
- Task count per status
- Drop-to-update functionality

### CreateTaskModal
- Modal form for task creation
- Type, priority, story points
- Form validation

## Custom Hooks

### useAuth
```javascript
const { user, isAuthenticated, login, logout } = useAuth();
```

### useProject
```javascript
const { projects, currentProject, getProjects } = useProject();
```

### useTask
```javascript
const { tasks, createTask, updateTask, deleteTask } = useTask();
```

## API Integration

### Authentication Flow
1. User submits login form
2. Receives JWT and refresh token
3. Stores in Redux and localStorage
4. Redirects to dashboard
5. On token expiry, refreshes automatically

### Real-time Updates
1. Connect to WebSocket on login
2. Join project/task rooms
3. Listen for updates
4. Update Redux state
5. React re-renders

## Styling

### Tailwind CSS
- Utility-first CSS framework
- Pre-configured with custom colors
- Responsive design classes
- Dark mode support (configured in config)

### Custom Styles
- Global styles in `styles/globals.css`
- Component-specific styles with Tailwind classes
- CSS modules if needed

## Performance Optimization

### Code Splitting
- Dynamic imports with `next/dynamic`
- Route-based code splitting

### Image Optimization
- Next.js Image component
- Automatic WebP conversion
- Lazy loading

### Caching
- Redux-Persist for state persistence
- API response caching
- Browser caching headers

### Bundle Size
- Tree-shaking unused code
- Lazy load heavy libraries
- Monitor with `next/bundle-analyzer`

## Environment Variables

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SOCKET_URL=http://localhost:5000

# Feature Flags
NEXT_PUBLIC_AUTH_ENABLED=true
NEXT_PUBLIC_ANALYTICS_ENABLED=false
```

## Form Handling

### Form Submission Flow
1. User fills form
2. Client-side validation
3. Submit to API
4. Handle loading state
5. Update Redux state
6. Show success/error toast
7. Redirect if needed

### Validation
- Email format
- Password strength
- Required fields
- Async validation (username availability)

## Testing

```bash
npm run test
npm run test:watch
npm run test:coverage
```

## Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel login
vercel
```

### Docker
```bash
docker build -t task-management-frontend .
docker run -p 3000:3000 task-management-frontend
```

### Manual Deploy
```bash
npm run build
npm start
```

## Common Tasks

### Adding a New Page
1. Create file in `src/pages/`
2. Export default React component
3. Add route link to Navbar

### Adding Redux State
1. Create slice in `src/redux/slices/`
2. Add to store in `src/redux/store.js`
3. Use `useSelector` and `useDispatch` in components

### Adding API Endpoint
1. Create method in `src/services/api.js`
2. Use in component with `useEffect`
3. Update Redux state with response

### Real-time Updates
1. Subscribe to event in `useEffect`
2. Update Redux state on event
3. Unsubscribe on component unmount
