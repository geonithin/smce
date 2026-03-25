import express from 'express'
import { asyncHandler } from '../middleware/errorHandler.js'

const router = express.Router()

// Mock College Data
const collegeData = {
  name: 'Siddaganga Institute of Technology',
  shortName: 'SMCE',
  location: 'Tumkur Road, Bangalore, Karnataka 562103',
  phone: '+91-9876543210',
  email: 'info@smce.ac.in',
  vision: 'To be a leading institution of engineering and technology excellence',
  mission: 'To impart quality education that develops technically sound engineers',
  established: 2000,
}

const programs = [
  { id: 1, name: 'Computer Science Engineering', duration: '4 years', intake: 180 },
  { id: 2, name: 'Electronics & Communication', duration: '4 years', intake: 120 },
  { id: 3, name: 'Mechanical Engineering', duration: '4 years', intake: 150 },
  { id: 4, name: 'Civil Engineering', duration: '4 years', intake: 100 },
  { id: 5, name: 'Electrical Engineering', duration: '4 years', intake: 100 },
]

const placements = {
  year: 2023,
  totalStudents: 400,
  placedStudents: 380,
  avgPackage: '6.5 LPA',
  highestPackage: '18 LPA',
  companies: ['Google', 'Microsoft', 'Amazon', 'Apple', 'Meta', 'Intel', 'Cisco', 'IBM'],
}

const testimonials = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    role: 'Software Engineer at Google',
    text: 'SMCE provided an excellent foundation in engineering fundamentals.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Priya Sharma',
    role: 'Data Scientist at Meta',
    text: 'The research opportunities and industry connections were invaluable.',
    rating: 5,
  },
]

// Routes
router.get('/college', asyncHandler(async (req, res) => {
  res.json({ success: true, data: collegeData })
}))

router.get('/programs', asyncHandler(async (req, res) => {
  res.json({ success: true, data: programs })
}))

router.get('/programs/:id', asyncHandler(async (req, res) => {
  const program = programs.find((p) => p.id === parseInt(req.params.id))
  if (!program) {
    return res.status(404).json({ success: false, message: 'Program not found' })
  }
  res.json({ success: true, data: program })
}))

router.get('/placements', asyncHandler(async (req, res) => {
  res.json({ success: true, data: placements })
}))

router.get('/testimonials', asyncHandler(async (req, res) => {
  res.json({ success: true, data: testimonials })
}))

router.post('/contact', asyncHandler(async (req, res) => {
  const { name, email, message } = req.body

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: 'Name, email, and message are required',
    })
  }

  // In a real app, this would save to database
  console.log('Contact form submission:', { name, email, message })

  res.json({
    success: true,
    message: 'Thank you for your message. We will get back to you soon!',
  })
}))

router.post('/login', asyncHandler(async (req, res) => {
  const { username, password } = req.body

  if (!username || !password) {
    return res.status(400).json({
      success: false,
      message: 'Username and password are required',
    })
  }

  // Mock authentication - in production, verify against database
  if (username === 'demo' && password === 'demo') {
    res.json({
      success: true,
      message: 'Login successful',
      token: 'mock-jwt-token',
      user: { id: 1, username, name: 'Demo User' },
    })
  } else {
    res.status(401).json({
      success: false,
      message: 'Invalid credentials',
    })
  }
}))

export default router
