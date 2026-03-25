# SMCE College Website - Full Stack Project

A modern, fully responsive college website featuring a clean design with Emerald Green and White color scheme.

## 🎯 Project Overview

This is a complete full-stack implementation of a professional college website with:

- **Modern Frontend**: React + Vite + Tailwind CSS with Framer Motion animations
- **Responsive Design**: Mobile-first approach with seamless desktop experience
- **Express Backend**: RESTful API with mock data (ready for database integration)
- **Professional UI**: Cards, smooth animations, and hover effects
- **Accessible Design**: WCAG-friendly contrast and semantic HTML

## 📁 Project Structure

```
smce/
├── frontend/                  # React + Vite + Tailwind
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   ├── pages/            # Page components
│   │   ├── assets/           # Images and icons
│   │   ├── App.jsx           # Main app component
│   │   └── index.css         # Global styles
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── index.html
├── backend/                   # Node.js + Express
│   ├── src/
│   │   ├── routes/           # API routes
│   │   ├── middleware/       # Express middleware
│   │   ├── config/           # Configuration
│   │   └── index.js          # Server entry point
│   ├── package.json
│   ├── .env.example
│   └── README.md
└── README.md                  # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm
- Git

### 1. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```
Frontend runs on `http://localhost:5173`

### 2. Backend Setup

```bash
cd backend
npm install
npm run dev
```
Backend runs on `http://localhost:5000`

### Open in Browser
Navigate to `http://localhost:5173` to see the website

## 📄 Key Features Implemented

### Navigation & Header
- ✅ Sticky navbar with scroll effects
- ✅ Mobile hamburger menu with smooth animation
- ✅ Active link indicators
- ✅ Logo branding

### Home Page Sections
- ✅ Hero section with CTA buttons
- ✅ Campus login card
- ✅ Vision & Mission section
- ✅ Features grid (6 cards)
- ✅ Placement partners grid
- ✅ Student testimonials carousel
- ✅ Gallery with lightbox preview
- ✅ Contact form

### Footer
- ✅ **Expandable footer** (key feature!)
- ✅ Minimal view with expand button
- ✅ Full-screen expanded view
- ✅ Mobile-friendly accordion sections
- ✅ Desktop multi-column grid

### Additional Pages
- ✅ About Us
- ✅ Academics
- ✅ Research & Innovation
- ✅ Life @ SMCE
- ✅ Admission Process
- ✅ Mandatory Disclosure

### Design System
- ✅ **Colors**: Emerald Green (#046A38) + White
- ✅ **Typography**: Inter/Poppins sans-serif
- ✅ **Animations**: Framer Motion
- ✅ **Components**: Cards, buttons, modals
- ✅ **Accessibility**: WCAG contrast standards

## 🎨 Responsive Breakpoints

| Device | Layout |
|--------|--------|
| Mobile (< 768px) | Single column, hamburger menu |
| Tablet (768px - 1024px) | 2-column adaptive layout |
| Desktop (> 1024px) | Multi-column grid, full width |

## 🔗 API Endpoints

### Available Routes
- `GET /api/college` - College information
- `GET /api/programs` - Engineering programs
- `GET /api/placements` - Placement data
- `GET /api/testimonials` - Student testimonials
- `POST /api/contact` - Contact form
- `POST /api/login` - User authentication (demo)

## 🛠️ Technology Stack

### Frontend
- React 18.2
- Vite 5.0
- Tailwind CSS 3.3
- Framer Motion 10.1
- React Router 6.20
- React Icons 5.0

### Backend
- Node.js + Express 4.18
- CORS enabled
- Async error handling
- Environment configuration

### Future Additions
- MongoDB/PostgreSQL for persistence
- User authentication (JWT)
- File uploads
- Email notifications
- Admin dashboard

## 📱 Mobile-First Approach

The entire design is built mobile-first and optimized for:
- Thumb-friendly touch targets (min 44px)
- Bottom-aligned controls for natural thumb reach
- Stacked layout on mobile
- Progressive enhancement for larger screens

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
# Deploy dist/ folder
```

### Backend (Heroku/Railway/Render)
```bash
cd backend
# Set environment variables
npm start
```

## 📝 Development

### Customizing Colors
Edit `frontend/tailwind.config.js` in the colors section

### Adding New Pages
1. Create page in `src/pages/`
2. Add route in `App.jsx`
3. Add menu item in `Navbar.jsx`

### Styling Guidelines
- Use Tailwind CSS classes
- Follow the emerald/white color scheme
- Add animations sparingly
- Test on mobile first

## 🤝 Contributing

1. Create feature branches
2. Follow existing code patterns
3. Test on mobile and desktop
4. Update documentation

## 📊 Performance

- Optimized bundle size
- Lazy loading for images
- Smooth 60fps animations
- Mobile-optimized assets

## ⚖️ License

MIT License - feel free to use for educational purposes

---

**Built with ❤️ for SMCE College**
