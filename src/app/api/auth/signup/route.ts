import { NextResponse } from 'next/server';
import { getUsers, saveUsers } from '@/lib/storage';
import { User } from '@/types';

export async function POST(request: Request) {
  try {
    const { name, email, password, childName, childGrade, childAge, interests } = await request.json();

    if (!name || !email || !password || !childName || !childGrade) {
      return NextResponse.json(
        { error: 'All required fields must be provided' },
        { status: 400 }
      );
    }

    const users = getUsers();
    const existing = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );

    if (existing) {
      return NextResponse.json(
        { error: 'An account with this email already exists' },
        { status: 409 }
      );
    }

    const newUser: User = {
      id: `usr_${Date.now()}`,
      name,
      email,
      password,
      avatar: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=250&q=80`,
      childName,
      childGrade,
      childAge: childAge ? Number(childAge) : 9,
      interests: Array.isArray(interests) && interests.length > 0 ? interests : ['Coding & Robotics', 'Science & STEM'],
      enrolledCourseIds: [],
      savedCourseIds: [],
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    saveUsers(users);

    const { password: _, ...safeUser } = newUser;
    return NextResponse.json({ user: safeUser, success: true }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Sign-up failed' },
      { status: 500 }
    );
  }
}
