import fs from 'fs';
import path from 'path';
import { Course, User, Booking } from '@/types';

const coursesFilePath = path.join(process.cwd(), 'data', 'courses.json');
const usersFilePath = path.join(process.cwd(), 'data', 'users.json');
const bookingsFilePath = path.join(process.cwd(), 'data', 'bookings.json');

// Ensure data files exist
function ensureFileExists(filePath: string, defaultContent: string) {
  try {
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, defaultContent, 'utf-8');
    }
  } catch (err) {
    console.error('File storage access error:', err);
  }
}

export function getCourses(): Course[] {
  try {
    ensureFileExists(coursesFilePath, '[]');
    const data = fs.readFileSync(coursesFilePath, 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

export function getUsers(): User[] {
  try {
    ensureFileExists(usersFilePath, '[]');
    const data = fs.readFileSync(usersFilePath, 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

export function saveUsers(users: User[]): void {
  try {
    ensureFileExists(usersFilePath, '[]');
    fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving users:', err);
  }
}

export function getBookings(): Booking[] {
  try {
    ensureFileExists(bookingsFilePath, '[]');
    const data = fs.readFileSync(bookingsFilePath, 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

export function saveBookings(bookings: Booking[]): void {
  try {
    ensureFileExists(bookingsFilePath, '[]');
    fs.writeFileSync(bookingsFilePath, JSON.stringify(bookings, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving bookings:', err);
  }
}
