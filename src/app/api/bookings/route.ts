import { NextResponse } from 'next/server';
import { getBookings, saveBookings, getUsers, saveUsers, getCourses } from '@/lib/storage';
import { Booking } from '@/types';

export async function POST(request: Request) {
  try {
    const { userId, courseId, timeSlot } = await request.json();

    if (!userId || !courseId) {
      return NextResponse.json(
        { error: 'User ID and Course ID are required' },
        { status: 400 }
      );
    }

    const users = getUsers();
    const userIndex = users.findIndex((u) => u.id === userId);
    if (userIndex === -1) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const courses = getCourses();
    const course = courses.find((c) => c.id === courseId);
    if (!course) {
      return NextResponse.json({ error: 'Course not found' }, { status: 404 });
    }

    // Check if already enrolled
    const user = users[userIndex];
    if (user.enrolledCourseIds.includes(courseId)) {
      return NextResponse.json(
        { message: 'Already enrolled in this course', user },
        { status: 200 }
      );
    }

    // Add enrollment
    user.enrolledCourseIds.push(courseId);
    users[userIndex] = user;
    saveUsers(users);

    // Create booking record
    const bookings = getBookings();
    const newBooking: Booking = {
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
    saveBookings(bookings);

    const { password: _, ...safeUser } = user;
    return NextResponse.json({
      success: true,
      booking: newBooking,
      user: safeUser,
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to process booking' },
      { status: 500 }
    );
  }
}
