export interface Teacher {
  name: string;
  title: string;
  avatar: string;
  rating: number;
  experience: string;
}

export interface Course {
  id: string;
  title: string;
  subject: string; // e.g. "Coding & Robotics", "Mathematics", "Science & STEM"
  grade: string;   // e.g. "Grades 3-5", "Grades 6-8", "Kindergarten - Grade 2", "High School (9-12)"
  minGrade: number;
  maxGrade: number;
  price: number;
  priceUnit: 'month' | 'course' | 'session';
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  teacher: Teacher;
  badge?: 'Bestseller' | 'Top Rated' | 'New' | 'Popular';
  thumbnail: string;
  description: string;
  duration: string;
  schedule: string;
  syllabus: string[];
  spotsLeft: number;
  classFormat: 'Live Group' | '1-on-1' | 'Self-Paced';
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  avatar: string;
  childName: string;
  childGrade: string;
  childAge: number;
  interests: string[];
  enrolledCourseIds: string[];
  savedCourseIds: string[];
  createdAt: string;
}

export interface Booking {
  id: string;
  userId: string;
  courseId: string;
  enrolledAt: string;
  status: 'Active' | 'Completed' | 'Upcoming';
  timeSlot: string;
  childName: string;
  courseTitle: string;
}

export interface FilterState {
  searchQuery: string;
  selectedGrades: string[];
  selectedSubjects: string[];
  priceRange: [number, number]; // [min, max]
  minRating: number;
  classFormat: string; // 'All' | 'Live Group' | '1-on-1' | 'Self-Paced'
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'rating-desc' | 'popular';
  page: number;
  itemsPerPage: number;
}
