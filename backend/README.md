# SMCE College Website - Backend

Express.js API server for the SMCE College website

## Project Structure

```
backend/
├── src/
│   ├── routes/        # API routes
│   ├── controllers/   # Business logic
│   ├── models/        # Database models
│   ├── middleware/    # Express middleware
│   ├── config/        # Configuration files
│   └── index.js       # Server entry point
├── .env.example       # Environment variables template
└── package.json       # Dependencies
```

## Getting Started

1. Copy `.env.example` to `.env` and configure

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start development server:
   ```bash
   npm run dev
   ```

4. The API will run on `http://localhost:5000`

## API Endpoints

- `GET /api/college` - College information
- `GET /api/programs` - All programs
- `GET /api/programs/:id` - Specific program
- `GET /api/placements` - Placement statistics
- `GET /api/testimonials` - Student testimonials
- `POST /api/contact` - Contact form submission
- `POST /api/login` - User login (demo)

## Environment Variables

```
PORT=5000
NODE_ENV=development
DATABASE_URL=mongodb://localhost:27017/smce-website
CORS_ORIGIN=http://localhost:5173
```
