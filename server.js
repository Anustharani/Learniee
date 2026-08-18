import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const DEFAULT_PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// Paths to JSON storage
const coursesFilePath = path.join(__dirname, 'data', 'courses.json');
const usersFilePath = path.join(__dirname, 'data', 'users.json');
const bookingsFilePath = path.join(__dirname, 'data', 'bookings.json');

// Helper functions for storage read/write
function readJson(filePath) {
  try {
    if (!fs.existsSync(filePath)) {
      return [];
    }
    const raw = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    console.error(`Error reading ${filePath}:`, err);
    return [];
  }
}

function writeJson(filePath, data) {
  try {
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error(`Error writing ${filePath}:`, err);
  }
}

// -------------------------------------------------------------
// API Endpoints (Node.js Express Backend)
// -------------------------------------------------------------

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Learniee Node.js Express Backend is Running!' });
});

// 1. Auth: Login Endpoint
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const users = readJson(usersFilePath);
  const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());

  if (!user || user.password !== password) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  const { password: _, ...safeUser } = user;
  return res.json({ success: true, user: safeUser });
});

// 2. Auth: Sign-Up Endpoint
app.post('/api/auth/signup', (req, res) => {
  const { name, email, password, childName, childGrade, childAge, interests } = req.body;

  if (!name || !email || !password || !childName || !childGrade) {
    return res.status(400).json({ error: 'All required fields must be provided' });
  }

  const users = readJson(usersFilePath);
  const existing = users.find((u) => u.email.toLowerCase() === email.toLowerCase());

  if (existing) {
    return res.status(409).json({ error: 'An account with this email already exists' });
  }

  const newUser = {
    id: `usr_${Date.now()}`,
    name,
    email,
    password,
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=250&q=80',
    childName,
    childGrade,
    childAge: childAge ? Number(childAge) : 9,
    interests: Array.isArray(interests) && interests.length > 0 ? interests : ['Coding & Robotics', 'Mathematics'],
    enrolledCourseIds: [],
    savedCourseIds: [],
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  writeJson(usersFilePath, users);

  const { password: _, ...safeUser } = newUser;
  return res.status(201).json({ success: true, user: safeUser });
});

// 3. Course Search & Filter Endpoint
app.get('/api/courses', (req, res) => {
  let courses = readJson(coursesFilePath);

  const query = (req.query.q || '').toLowerCase();
  const grades = [].concat(req.query.grade || []);
  const subjects = [].concat(req.query.subject || []);
  const minPrice = Number(req.query.minPrice) || 0;
  const maxPrice = Number(req.query.maxPrice) || 500;
  const minRating = Number(req.query.minRating) || 0;
  const classFormat = req.query.classFormat || '';
  const sortBy = req.query.sortBy || 'featured';
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 6;

  // Search Filter
  if (query) {
    courses = courses.filter(
      (c) =>
        c.title.toLowerCase().includes(query) ||
        c.subject.toLowerCase().includes(query) ||
        c.description.toLowerCase().includes(query) ||
        c.teacher.name.toLowerCase().includes(query)
    );
  }

  // Grade Filter
  if (grades.length > 0) {
    courses = courses.filter((c) => grades.includes(c.grade));
  }

  // Subject Filter
  if (subjects.length > 0) {
    courses = courses.filter((c) => subjects.includes(c.subject));
  }

  // Price Filter
  courses = courses.filter((c) => c.price >= minPrice && c.price <= maxPrice);

  // Rating Filter
  if (minRating > 0) {
    courses = courses.filter((c) => c.rating >= minRating);
  }

  // Class Format Filter
  if (classFormat && classFormat !== 'All') {
    courses = courses.filter((c) => c.classFormat === classFormat);
  }

  // Sorting
  switch (sortBy) {
    case 'price-asc':
      courses.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      courses.sort((a, b) => b.price - a.price);
      break;
    case 'rating-desc':
      courses.sort((a, b) => b.rating - a.rating);
      break;
    case 'popular':
      courses.sort((a, b) => b.reviewCount - a.reviewCount);
      break;
    default:
      break;
  }

  const totalResults = courses.length;
  const totalPages = Math.ceil(totalResults / limit) || 1;
  const startIndex = (page - 1) * limit;
  const paginatedCourses = courses.slice(startIndex, startIndex + limit);

  return res.json({
    courses: paginatedCourses,
    pagination: {
      totalResults,
      totalPages,
      currentPage: page,
      limit,
    },
  });
});

// 4. Bookings Endpoint (Course Enrollment)
app.post('/api/bookings', (req, res) => {
  const { userId, courseId, timeSlot } = req.body;

  if (!userId || !courseId) {
    return res.status(400).json({ error: 'User ID and Course ID are required' });
  }

  const users = readJson(usersFilePath);
  const userIndex = users.findIndex((u) => u.id === userId);
  if (userIndex === -1) {
    return res.status(404).json({ error: 'User not found' });
  }

  const courses = readJson(coursesFilePath);
  const course = courses.find((c) => c.id === courseId);
  if (!course) {
    return res.status(404).json({ error: 'Course not found' });
  }

  const user = users[userIndex];
  if (!user.enrolledCourseIds.includes(courseId)) {
    user.enrolledCourseIds.push(courseId);
    users[userIndex] = user;
    writeJson(usersFilePath, users);
  }

  const bookings = readJson(bookingsFilePath);
  const newBooking = {
    id: `bk_${Date.now()}`,
    userId,
    courseId,
    enrolledAt: new Date().toISOString(),
    status: 'Active',
    timeSlot: timeSlot || course.schedule,
    childName: user.childName,
    courseTitle: course.title,
  };
  bookings.push(newBooking);
  writeJson(bookingsFilePath, bookings);

  const { password: _, ...safeUser } = user;
  return res.json({ success: true, booking: newBooking, user: safeUser });
});

// Start Express Node.js Server on port 5001
const server = app.listen(DEFAULT_PORT, () => {
  console.log(`🚀 Learniee Node.js Express Server running on http://localhost:${DEFAULT_PORT}`);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    const FALLBACK_PORT = 5002;
    console.log(`Port ${DEFAULT_PORT} in use, switching to http://localhost:${FALLBACK_PORT}`);
    app.listen(FALLBACK_PORT, () => {
      console.log(`🚀 Learniee Node.js Express Server running on http://localhost:${FALLBACK_PORT}`);
    });
  }
});
