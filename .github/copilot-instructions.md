<!-- Use this file to provide workspace-specific custom instructions to Copilot. -->

# SMCE College Website - Development Guidelines

## Project Overview

Full-stack college website with React frontend and Express.js backend. Mobile-first design using Emerald Green (#046A38) and White color scheme.

## Workspace Structure

```
smce/
├── frontend/    - React + Vite + Tailwind CSS
├── backend/     - Node.js + Express API
└── README.md    - Project documentation
```

## Frontend Development

### Key Technologies
- React 18.2 with React Router
- Tailwind CSS for styling
- Framer Motion for animations
- Vite for fast builds

### Component Organization
- `src/components/` - Reusable UI components
- `src/pages/` - Route-based page components
- `src/assets/` - Images and media
- `src/utils/` - Helper functions

### Design System
- **Colors**: Emerald Dark (#046A38), White
- **Spacing**: Tailwind defaults with custom extensions
- **Animations**: Framer Motion with smooth transitions
- **Typography**: Inter/Poppins sans-serif

### Dev Commands
```bash
cd frontend
npm install          # Install dependencies
npm run dev          # Start dev server (port 5173)
npm run build        # Build for production
npm run preview      # Preview production build
```

## Backend Development

### Key Technologies
- Express.js for HTTP server
- CORS enabled for frontend communication
- Error handling middleware
- Mock data endpoints (ready for database integration)

### API Endpoints
- `GET /api/college` - College information
- `GET /api/programs` - All programs
- `POST /api/contact` - Contact form
- `POST /api/login` - User authentication (demo)

### Dev Commands
```bash
cd backend
npm install          # Install dependencies
npm run dev          # Start dev server (port 5000)
npm start            # Run production server
```

## Development Workflow

### Starting Both Servers
1. **Terminal 1**: `cd frontend && npm run dev`
2. **Terminal 2**: `cd backend && npm run dev`
3. Visit `http://localhost:5173`

### Adding New Features
1. Create component/page
2. Add required styling with Tailwind
3. Integrate animations with Framer Motion
4. Test responsiveness (mobile, tablet, desktop)
5. Update backend API if needed

### Mobile-First Development
- Always design mobile layout first
- Use Tailwind breakpoints: sm(640px), md(768px), lg(1024px)
- Test on real mobile devices
- Optimize touch targets (min 44px)

## Code Standards

### Frontend
- Use functional components with hooks
- Implement `whileInView` for scroll animations
- Use semantic HTML
- Keep components under 300 lines
- Document complex logic

### Backend
- Use async/await for promises
- Implement error handling in routes
- Validate request data
- Use middleware for cross-cutting concerns

## File Naming Conventions
- Components: PascalCase (Hero.jsx)
- Pages: PascalCase (Home.jsx)
- Utilities: camelCase (helpers.js)
- CSS: Global in index.css, inline with Tailwind

## Important Paths

Frontend:
- Components: `frontend/src/components/`
- Pages: `frontend/src/pages/`
- Styles: `frontend/src/index.css`
- Config: `frontend/tailwind.config.js`

Backend:
- Routes: `backend/src/routes/`
- Controllers: `backend/src/controllers/`
- Middleware: `backend/src/middleware/`
- Server: `backend/src/index.js`

## Testing & Debugging

### Frontend
- Use React DevTools extension
- Check browser console for errors
- Test responsive design with Chrome DevTools
- Use Framer Motion DevTools for animation debugging

### Backend
- Check terminal logs
- Use Postman/REST Client for API testing
- Test CORS configuration
- Validate request/response formats

## Performance Optimization

### Frontend
- Enable component code splitting
- Optimize images with appropriate formats
- Use React.lazy for route-based code splitting
- Monitor bundle size with Vite analysis

### Backend
- Implement caching for repeated queries
- Use pagination for large datasets
- Optimize database queries (when implemented)
- Monitor API response times

## Common Tasks

### Add New Route
1. Create page component in `frontend/src/pages/`
2. Add route in `App.jsx`
3. Add menu item in `Navbar.jsx`

### Create New Component
1. Create file in `src/components/`
2. Use Framer Motion for animations
3. Style with Tailwind CSS
4. Export and import in parent

### Add API Endpoint
1. Add route handler in `backend/src/routes/api.js`
2. Implement controller if needed
3. Test with REST client
4. Document in backend README

## Next Steps

- [ ] Integration with MongoDB/PostgreSQL
- [ ] User authentication with JWT
- [ ] Image upload functionality
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] SEO optimization
- [ ] CI/CD pipeline setup

## Resources

- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion)
- [Express.js](https://expressjs.com)
- [Vite Docs](https://vitejs.dev)

---

**Last Updated**: March 2024
**Team**: Full Stack Development
