import { NextResponse } from 'next/server';
import { getCourses } from '@/lib/storage';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const query = searchParams.get('q')?.toLowerCase() || '';
    const grades = searchParams.getAll('grade');
    const subjects = searchParams.getAll('subject');
    const minPrice = Number(searchParams.get('minPrice')) || 0;
    const maxPrice = Number(searchParams.get('maxPrice')) || 500;
    const minRating = Number(searchParams.get('minRating')) || 0;
    const classFormat = searchParams.get('classFormat') || '';
    const sortBy = searchParams.get('sortBy') || 'featured';
    const page = Number(searchParams.get('page')) || 1;
    const limit = Number(searchParams.get('limit')) || 6;

    let courses = getCourses();

    // 1. Text Search Filter
    if (query) {
      courses = courses.filter((c) =>
        c.title.toLowerCase().includes(query) ||
        c.subject.toLowerCase().includes(query) ||
        c.description.toLowerCase().includes(query) ||
        c.teacher.name.toLowerCase().includes(query) ||
        c.grade.toLowerCase().includes(query)
      );
    }

    // 2. Grade Filter
    if (grades.length > 0) {
      courses = courses.filter((c) => grades.includes(c.grade));
    }

    // 3. Subject Filter
    if (subjects.length > 0) {
      courses = courses.filter((c) => subjects.includes(c.subject));
    }

    // 4. Price Filter
    courses = courses.filter((c) => c.price >= minPrice && c.price <= maxPrice);

    // 5. Rating Filter
    if (minRating > 0) {
      courses = courses.filter((c) => c.rating >= minRating);
    }

    // 6. Class Format Filter
    if (classFormat && classFormat !== 'All') {
      courses = courses.filter((c) => c.classFormat === classFormat);
    }

    // 7. Sorting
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
      case 'featured':
      default:
        // Default featured sorting
        break;
    }

    const totalResults = courses.length;
    const totalPages = Math.ceil(totalResults / limit) || 1;
    const startIndex = (page - 1) * limit;
    const paginatedCourses = courses.slice(startIndex, startIndex + limit);

    return NextResponse.json({
      courses: paginatedCourses,
      pagination: {
        totalResults,
        totalPages,
        currentPage: page,
        limit,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch courses' },
      { status: 500 }
    );
  }
}
