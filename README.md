# Learniee — Parent Dashboard & Course Search Engine

A modern ed-tech web platform for parents to search, filter, and book live online courses for their children.

Built with **Node.js (Express.js Backend)**, **Next.js 14 (React Frontend)**, **TypeScript**, and **Tailwind CSS**.

---

## 🚀 Features Built

### 1. Dedicated Node.js Express Backend (`server.js`)
- Standalone Node.js REST server using Express.js.
- Endpoints:
  - `POST /api/auth/login`: Authenticates parent against `data/users.json`.
  - `POST /api/auth/signup`: Registers a new parent account and child profile.
  - `GET /api/courses`: Serves combinable multi-filtered, searched, sorted, and paginated course data.
  - `POST /api/bookings`: Processes course enrollment and updates JSON records.
  - `GET /api/health`: Node.js server health check.

### 2. Real Authentication Flow (`AuthContext`)
- **Working Login & Sign-up**: Create parent accounts with child details (grade, age, learning interests), log in, stay logged in with persistent session state (`localStorage` + Node.js JSON storage).
- **⚡ Quick Demo Login**: Single-click evaluator login button pre-loaded with sample parent credentials (**Sarah Jenkins**).
- **Protected Routes**: Restricts enrollment and personalized dashboard features to authenticated parents.

### 3. Parent Dashboard (`/`)
- **Parent & Child Profile Banner**: Displays parent info, child's grade, age, and quick subject interest tags.
- **Key Metrics Overview**: Active enrolments, saved wishlist count, weekly learning hours, next live session indicator.
- **Active Enrolments Section**: Progress bars, upcoming live class schedules, teacher details, and classroom access buttons.
- **Saved Wishlist**: Bookmarked courses with one-click enrollment.
- **Grade Recommendations**: Curated course suggestions matching the child's grade level.

### 4. Course Search Engine (`/search`)
- **Live Keyword Search**: Instant searching across course titles, subjects, descriptions, and instructor names.
- **Combinable Multi-Filters**:
  - **Grade Level**: Kindergarten - Grade 2, Grades 3-5, Grades 6-8, High School (9-12).
  - **Subject Category**: Coding & Robotics, Mathematics, Science & STEM, Creative Writing, Foreign Languages, Art & Digital Design, Public Speaking.
  - **Price Range**: Interactive slider ($0 - $300/mo).
  - **Teacher Rating**: 4.0+, 4.5+, 4.8+ stars.
  - **Class Format**: Live Group, 1-on-1, Self-Paced.
- **Sorting Options**: Featured/Recommended, Price (Low $\rightarrow$ High, High $\rightarrow$ Low), Highest Rating, Popularity.
- **Pagination & Controls**: Configurable items per page (6, 12, 24) with responsive page switcher.
- **Clean Empty State**: Friendly UI when zero courses match filters, complete with active filter pill removals and a 1-click filter reset.

### 5. Interactive Course Detail & Booking Modal
- Full course syllabus breakdown, instructor credentials card, student reviews, schedule options.
- **Real-Time Booking**: One-click course enrollment that updates the Parent Dashboard instantly.

---

## 💾 Storage Architecture & Example Data Row

### Where Data is Stored
Data is stored locally in JSON format inside the `/data` directory managed by the Node.js Express server:
- `data/courses.json`: Catalog of 12+ realistic ed-tech courses across all subjects & grade levels.
- `data/users.json`: Parent accounts and credentials.
- `data/bookings.json`: Active student course enrolments.

### Example JSON Row (`data/courses.json`)

```json
{
  "id": "crs_001",
  "title": "Fun with Python: Game Coding for Kids",
  "subject": "Coding & Robotics",
  "grade": "Grades 3-5",
  "minGrade": 3,
  "maxGrade": 5,
  "price": 120,
  "priceUnit": "month",
  "originalPrice": 150,
  "rating": 4.9,
  "reviewCount": 142,
  "teacher": {
    "name": "Dr. Alex Rivera",
    "title": "Computer Science Educator",
    "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80",
    "rating": 4.9,
    "experience": "8+ years teaching young coders"
  },
  "badge": "Bestseller",
  "thumbnail": "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
  "description": "An interactive, project-based introduction to Python programming designed specifically for young minds. Build retro arcade games step-by-step!",
  "duration": "8 weeks (2 hrs/week)",
  "schedule": "Tues & Thurs, 4:30 PM EST",
  "syllabus": [
    "Introduction to Variables and Shapes",
    "Building interactive animations with Python Turtle",
    "Logic & Decision Making with Games",
    "Final Capstone Project: Create your own arcade game"
  ],
  "spotsLeft": 4,
  "classFormat": "Live Group"
}
```

### Example User Row (`data/users.json`)

```json
{
  "id": "usr_demo101",
  "name": "Sarah Jenkins",
  "email": "sarah.jenkins@example.com",
  "password": "password123",
  "avatar": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=250&q=80",
  "childName": "Leo Jenkins",
  "childGrade": "Grades 3-5",
  "childAge": 10,
  "interests": ["Coding & Robotics", "Science & STEM", "Mathematics"],
  "enrolledCourseIds": ["crs_001", "crs_003"],
  "savedCourseIds": ["crs_002", "crs_004", "crs_007"],
  "createdAt": "2026-01-15T08:30:00Z"
}
```

---

## 🛠️ Local Development & Setup

### Prerequisites
- Node.js 18.x or higher
- npm or yarn

### Steps to Run

```bash
# 1. Install dependencies
npm install

# 2. Start the Node.js Express server
npm run server
# Running on http://localhost:5000

# 3. In another terminal window, start the React frontend
npm run dev
# Running on http://localhost:3000
```

### Evaluation Demo Account
- **Email**: `sarah.jenkins@example.com`
- **Password**: `password123`
- Or simply click the **"⚡ Quick 1-Click Demo Login"** button on the login modal!

---

## 🔮 What I'd Improve with More Time

1. **Database Upgrade**: Replace local JSON files with Prisma ORM + PostgreSQL / Supabase for atomic transactions, indexing, and scalable full-text course search.
2. **JWT Authentication Tokens**: Implement JSON Web Tokens (JWT) & HTTP-only cookies in Node.js for stateless authentication security.
3. **Multi-Child Profile Switcher**: Allow parents with multiple children to switch between active profiles (e.g. Leo in 5th grade vs. Maya in 8th grade) with dynamic dashboard filter updates.
4. **Calendar & Homework Integration**: Add an interactive weekly calendar view showing live class Zoom links, assignment deadlines, and instructor feedback notes.
5. **Real-time Seat Booking**: Add WebSockets / Socket.io to decrement available course spots live when other parents complete a booking.
