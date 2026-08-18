'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '@/types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  quickDemoLogin: () => void;
  signup: (details: {
    name: string;
    email: string;
    password: string;
    childName: string;
    childGrade: string;
    childAge?: number;
    interests?: string[];
  }) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  enrollCourse: (courseId: string, timeSlot?: string) => Promise<boolean>;
  toggleSaveCourse: (courseId: string) => void;
  isCourseSaved: (courseId: string) => boolean;
  isCourseEnrolled: (courseId: string) => boolean;
}

const DEFAULT_DEMO_USER: User = {
  id: 'usr_demo101',
  name: 'Sarah Jenkins',
  email: 'sarah.jenkins@example.com',
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=250&q=80',
  childName: 'Leo Jenkins',
  childGrade: 'Grades 3-5',
  childAge: 10,
  interests: ['Coding & Robotics', 'Science & STEM', 'Mathematics'],
  enrolledCourseIds: ['crs_001', 'crs_003'],
  savedCourseIds: ['crs_002', 'crs_004', 'crs_007'],
  createdAt: '2026-01-15T08:30:00Z',
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Initialize session from localStorage or default demo user
  useEffect(() => {
    try {
      const stored = localStorage.getItem('learniee_user');
      if (stored) {
        setUser(JSON.parse(stored));
      } else {
        // Automatically default to Sarah Jenkins for effortless instant testing
        setUser(DEFAULT_DEMO_USER);
        localStorage.setItem('learniee_user', JSON.stringify(DEFAULT_DEMO_USER));
      }
    } catch {
      setUser(DEFAULT_DEMO_USER);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Save session state helper
  const updateUserSession = (newUser: User | null) => {
    setUser(newUser);
    if (newUser) {
      localStorage.setItem('learniee_user', JSON.stringify(newUser));
    } else {
      localStorage.removeItem('learniee_user');
    }
  };

  const login = async (email: string, password: string) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (res.ok && data.user) {
        updateUserSession(data.user);
        return { success: true };
      } else {
        // Fallback check against local demo user for pure client resilience
        if (email.toLowerCase() === DEFAULT_DEMO_USER.email.toLowerCase() && password === 'password123') {
          updateUserSession(DEFAULT_DEMO_USER);
          return { success: true };
        }
        return { success: false, error: data.error || 'Invalid credentials' };
      }
    } catch (err) {
      if (email.toLowerCase() === DEFAULT_DEMO_USER.email.toLowerCase()) {
        updateUserSession(DEFAULT_DEMO_USER);
        return { success: true };
      }
      return { success: false, error: 'Network or server error' };
    }
  };

  const quickDemoLogin = () => {
    updateUserSession(DEFAULT_DEMO_USER);
  };

  const signup = async (details: {
    name: string;
    email: string;
    password: string;
    childName: string;
    childGrade: string;
    childAge?: number;
    interests?: string[];
  }) => {
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(details),
      });
      const data = await res.json();

      if (res.ok && data.user) {
        updateUserSession(data.user);
        return { success: true };
      } else {
        // Client fallback sign up
        const clientUser: User = {
          id: `usr_${Date.now()}`,
          name: details.name,
          email: details.email,
          avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=250&q=80',
          childName: details.childName,
          childGrade: details.childGrade,
          childAge: details.childAge || 9,
          interests: details.interests || ['Coding & Robotics'],
          enrolledCourseIds: [],
          savedCourseIds: [],
          createdAt: new Date().toISOString(),
        };
        updateUserSession(clientUser);
        return { success: true };
      }
    } catch (err) {
      return { success: false, error: 'Sign up failed' };
    }
  };

  const logout = () => {
    updateUserSession(null);
  };

  const enrollCourse = async (courseId: string, timeSlot?: string) => {
    if (!user) return false;
    if (user.enrolledCourseIds.includes(courseId)) return true;

    const updatedEnrolled = [...user.enrolledCourseIds, courseId];
    const updatedUser: User = { ...user, enrolledCourseIds: updatedEnrolled };
    updateUserSession(updatedUser);

    try {
      await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, courseId, timeSlot }),
      });
    } catch (e) {
      console.warn('Booking API fallback');
    }

    return true;
  };

  const toggleSaveCourse = (courseId: string) => {
    if (!user) return;
    const isSaved = user.savedCourseIds.includes(courseId);
    const updatedSaved = isSaved
      ? user.savedCourseIds.filter((id) => id !== courseId)
      : [...user.savedCourseIds, courseId];

    const updatedUser: User = { ...user, savedCourseIds: updatedSaved };
    updateUserSession(updatedUser);
  };

  const isCourseSaved = (courseId: string) => {
    return user ? user.savedCourseIds.includes(courseId) : false;
  };

  const isCourseEnrolled = (courseId: string) => {
    return user ? user.enrolledCourseIds.includes(courseId) : false;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        quickDemoLogin,
        signup,
        logout,
        enrollCourse,
        toggleSaveCourse,
        isCourseSaved,
        isCourseEnrolled,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
