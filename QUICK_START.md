# SMCE College Website - Quick Start Guide

## ⚡ 5-Minute Setup

### 1. Install Dependencies

```bash
# Frontend
cd frontend
npm install

# Backend (in another terminal)
cd backend
npm install
```

### 2. Start Development Servers

**Terminal 1: Frontend**
```bash
cd frontend
npm run dev
```
✅ Frontend runs on `http://localhost:5173`

**Terminal 2: Backend**
```bash
cd backend
npm run dev
```
✅ Backend runs on `http://localhost:5000`

### 3. Open in Browser
Navigate to `http://localhost:5173`

---

## 📱 What You'll See

### Home Page Features
- **Hero Section**: Full-width with gradient background and CTA buttons
- **Campus Login**: Prominent card for portal access
- **Vision & Mission**: Two-column layout describing institute values
- **Why Choose SMCE**: 6 feature cards with icons
- **Placement Partners**: Company logos grid
- **Testimonials**: Student success stories
- **Gallery**: Image grid with lightbox preview
- **Contact Section**: Contact form and social links
- **Expandable Footer**: Click "More" at the bottom to expand

### Navigation
- Sticky navbar with responsive mobile menu
- 7 main pages with navigation
- Active link highlighting

---

## 🎨 Customization Examples

### Change Emerald Green Color
Edit `frontend/tailwind.config.js`:
```javascript
emerald: {
  dark: '#YOUR_COLOR',      // Primary green
  light: '#YOUR_COLOR',     // Lighter shade
  lightest: '#YOUR_COLOR',  // Lightest shade
}
```

### Add New Section to Home
1. Create component: `frontend/src/components/NewSection.jsx`
2. Import in `frontend/src/pages/Home.jsx`
3. Add to JSX: `<NewSection />`

### Add Backend Data
Edit `backend/src/routes/api.js` and create new endpoint

---

## 📁 Key Files to Edit

| File | Purpose |
|------|---------|
| `frontend/src/pages/Home.jsx` | Home page layout |
| `frontend/src/components/Navbar.jsx` | Navigation menu |
| `frontend/tailwind.config.js` | Colors, fonts, animations |
| `backend/src/routes/api.js` | API endpoints |

---

## 🚀 Build for Production

### Frontend
```bash
cd frontend
npm run build
# Generates: frontend/dist/
```

### Backend
```bash
cd backend
npm start
```

---

## 🐛 Troubleshooting

### Port 5173 already in use?
```bash
# Change in frontend/vite.config.js
server: { port: 3000 }
```

### Port 5000 already in use?
```bash
# Change in backend/.env
PORT=5001
```

### CORS errors?
Check `backend/src/index.js` CORS configuration matches your frontend URL

---

## 📚 Next Steps

1. **Database**: Connect MongoDB to backend
2. **Auth**: Implement user login system
3. **Content**: Replace mock data with real content
4. **Images**: Add campus photos to gallery
5. **Forms**: Connect contact form to backend
6. **Deployment**: Deploy to Vercel (frontend) + Render (backend)

---

## 🎓 Learning Resources

- React: https://react.dev
- Tailwind: https://tailwindcss.com
- Framer Motion: https://www.framer.com/motion
- Express: https://expressjs.com

---

**Happy Coding! 🚀**
