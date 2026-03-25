# SMCE College Website - Frontend

A modern, mobile-first college website built with React, Tailwind CSS, and Framer Motion.

## 🎯 Features

- **Responsive Design**: Mobile-first approach with seamless desktop experience
- **Smooth Animations**: Framer Motion for elegant transitions
- **Modern UI**: Card-based components with hover effects
- **Accessible**: WCAG-friendly contrast and semantic HTML
- **Fast**: Built with Vite for optimal development experience

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Sticky navbar with mobile menu
│   │   ├── Hero.jsx             # Hero section with CTA
│   │   ├── CampusLogin.jsx      # Campus portal card
│   │   ├── VisionMission.jsx    # Vision & Mission section
│   │   ├── Features.jsx         # Features grid
│   │   ├── PlacementPartners.jsx # Companies grid
│   │   ├── Testimonials.jsx     # Student quotes
│   │   ├── Gallery.jsx          # Image gallery with lightbox
│   │   ├── Contact.jsx          # Contact form & info
│   │   └── Footer.jsx           # Expandable footer
│   ├── pages/
│   │   ├── Home.jsx             # Home page
│   │   ├── About.jsx            # About Us page
│   │   ├── Academics.jsx        # Academics page
│   │   ├── Research.jsx         # Research page
│   │   ├── LifeAtSMCE.jsx       # Campus life page
│   │   ├── Admission.jsx        # Admission process
│   │   └── MandatoryDisclosure.jsx
│   ├── App.jsx                  # Main app component
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── index.html
```

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Opens on `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 🛠️ Available Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |

## 🎨 Design System

### Colors
- **Primary**: Emerald Dark (#046A38)
- **Secondary**: White (#FFFFFF)
- **Accent**: Emerald Light, Emerald Lightest

### Typography
- **Font**: Inter, Poppins (sans-serif)
- **Headings**: Bold
- **Body**: Medium/Light weight

### Components
- **Cards**: Soft shadows, rounded corners
- **Buttons**: Rounded, hover elevation
- **Animations**: Smooth 0.3-0.6s transitions

## 📱 Responsive Breakpoints

```css
Mobile: < 768px   (sm)
Tablet: 768px+    (md)
Desktop: 1024px+  (lg)
```

## 🔗 Integrating with Backend

The frontend expects the backend API at `http://localhost:5000`:

```javascript
// Example API call
const response = await fetch('/api/college')
const data = await response.json()
```

Proxy is configured in `vite.config.js`:
```javascript
'/api': {
  target: 'http://localhost:5000',
  changeOrigin: true,
}
```

## 🎯 Component Documentation

### Navbar
- Sticky on scroll
- Mobile hamburger menu
- Active link highlighting
- Smooth animations

### Hero
- Full-width with gradient
- Multiple CTA buttons
- Play button animation

### Footer
- **Expandable feature** (click More/Less)
- Minimal view by default
- Desktop: Multi-column grid
- Mobile: Accordion sections

### Gallery
- Image grid with hover zoom
- Lightbox modal view
- Navigation arrows
- Image counter

## 🚀 Building Components

### Creating a New Component

```jsx
import { motion } from 'framer-motion'

const MyComponent = () => {
  return (
    <section className="py-12 md:py-16 px-4 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto"
      >
        {/* Content */}
      </motion.div>
    </section>
  )
}

export default MyComponent
```

### Adding a New Page

1. Create in `src/pages/NewPage.jsx`
2. Add route in `App.jsx`
3. Add menu item in `Navbar.jsx`

## 📦 Key Dependencies

- **React 18.2**: UI framework
- **Vite 5.0**: Build tool
- **Tailwind CSS 3.3**: Utility-first CSS
- **Framer Motion 10.1**: Animation library
- **React Router 6.20**: Client-side routing
- **React Icons 5.0**: Icon library

## 🎨 Customization

### Change Primary Color

Edit `tailwind.config.js`:
```javascript
colors: {
  emerald: {
    dark: '#YOUR_COLOR',
    light: '#YOUR_COLOR',
    lightest: '#YOUR_COLOR',
  },
}
```

### Adjust Spacing

Modify theme values in `tailwind.config.js`

### Add New Animations

Define in `tailwind.config.js` keyframes section

## 🔍 Performance Tips

- Use `whileInView` for animations triggered on scroll
- Lazy load images when possible
- Code splitting for route-based pages
- Optimize font loading

## 📝 Best Practices

- Mobile-first design always
- Test on real devices
- Use semantic HTML
- Maintain consistent spacing
- Keep component tree shallow
- Document complex components

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Change port in vite.config.js
server: {
  port: 3000
}
```

### Build Size Too Large
- Check Tailwind unused styles
- Tree-shake unused dependencies
- Lazy load heavy components

### Animations Janky
- Reduce animation complexity
- Use `will-change` CSS property
- Test on target devices

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm run build
vercel --prod
```

### Netlify
```bash
npm run build
# Drag dist/ folder to Netlify
```

### Self-Hosted
```bash
npm run build
# Serve dist/ with any web server
```

---

**Frontend for SMCE College Website** ✨
