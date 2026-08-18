'use client';

import React, { createContext, useContext, useState, useMemo } from 'react';
import { Course, FilterState } from '../types';
import defaultCourses from '../data/courses.json';

interface CourseContextType {
  courses: Course[];
  filteredCourses: Course[];
  paginatedCourses: Course[];
  filters: FilterState;
  selectedCourse: Course | null;
  isDetailModalOpen: boolean;
  totalResults: number;
  totalPages: number;
  allSubjects: string[];
  allGrades: string[];
  setSearchQuery: (query: string) => void;
  toggleGradeFilter: (grade: string) => void;
  toggleSubjectFilter: (subject: string) => void;
  setPriceRange: (range: [number, number]) => void;
  setMinRating: (rating: number) => void;
  setClassFormat: (format: string) => void;
  setSortBy: (sort: FilterState['sortBy']) => void;
  setPage: (page: number) => void;
  setItemsPerPage: (limit: number) => void;
  resetFilters: () => void;
  openCourseDetail: (course: Course) => void;
  closeCourseDetail: () => void;
  activeFilterCount: number;
}

const initialFilters: FilterState = {
  searchQuery: '',
  selectedGrades: [],
  selectedSubjects: [],
  priceRange: [0, 300],
  minRating: 0,
  classFormat: 'All',
  sortBy: 'featured',
  page: 1,
  itemsPerPage: 6,
};

const CourseContext = createContext<CourseContextType | undefined>(undefined);

export const CourseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [courses] = useState<Course[]>(defaultCourses as Course[]);
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState<boolean>(false);

  const allSubjects = useMemo(() => {
    return Array.from(new Set(courses.map((c) => c.subject))).sort();
  }, [courses]);

  const allGrades = useMemo(() => {
    return [
      'Kindergarten - Grade 2',
      'Grades 3-5',
      'Grades 6-8',
      'High School (9-12)',
    ];
  }, []);

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      if (filters.searchQuery) {
        const q = filters.searchQuery.toLowerCase();
        const matchesQuery =
          course.title.toLowerCase().includes(q) ||
          course.subject.toLowerCase().includes(q) ||
          course.description.toLowerCase().includes(q) ||
          course.teacher.name.toLowerCase().includes(q) ||
          course.grade.toLowerCase().includes(q);
        if (!matchesQuery) return false;
      }

      if (filters.selectedGrades.length > 0) {
        if (!filters.selectedGrades.includes(course.grade)) return false;
      }

      if (filters.selectedSubjects.length > 0) {
        if (!filters.selectedSubjects.includes(course.subject)) return false;
      }

      if (course.price < filters.priceRange[0] || course.price > filters.priceRange[1]) {
        return false;
      }

      if (filters.minRating > 0 && course.rating < filters.minRating) {
        return false;
      }

      if (filters.classFormat !== 'All' && course.classFormat !== filters.classFormat) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      switch (filters.sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'rating-desc':
          return b.rating - a.rating;
        case 'popular':
          return b.reviewCount - a.reviewCount;
        case 'featured':
        default:
          return 0;
      }
    });
  }, [courses, filters]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.searchQuery) count++;
    count += filters.selectedGrades.length;
    count += filters.selectedSubjects.length;
    if (filters.priceRange[0] > 0 || filters.priceRange[1] < 300) count++;
    if (filters.minRating > 0) count++;
    if (filters.classFormat !== 'All') count++;
    return count;
  }, [filters]);

  const totalResults = filteredCourses.length;
  const totalPages = Math.ceil(totalResults / filters.itemsPerPage) || 1;

  const paginatedCourses = useMemo(() => {
    const start = (filters.page - 1) * filters.itemsPerPage;
    return filteredCourses.slice(start, start + filters.itemsPerPage);
  }, [filteredCourses, filters.page, filters.itemsPerPage]);

  const setSearchQuery = (query: string) => {
    setFilters((prev) => ({ ...prev, searchQuery: query, page: 1 }));
  };

  const toggleGradeFilter = (grade: string) => {
    setFilters((prev) => {
      const exists = prev.selectedGrades.includes(grade);
      const nextGrades = exists
        ? prev.selectedGrades.filter((g) => g !== grade)
        : [...prev.selectedGrades, grade];
      return { ...prev, selectedGrades: nextGrades, page: 1 };
    });
  };

  const toggleSubjectFilter = (subject: string) => {
    setFilters((prev) => {
      const exists = prev.selectedSubjects.includes(subject);
      const nextSubjects = exists
        ? prev.selectedSubjects.filter((s) => s !== subject)
        : [...prev.selectedSubjects, subject];
      return { ...prev, selectedSubjects: nextSubjects, page: 1 };
    });
  };

  const setPriceRange = (range: [number, number]) => {
    setFilters((prev) => ({ ...prev, priceRange: range, page: 1 }));
  };

  const setMinRating = (rating: number) => {
    setFilters((prev) => ({ ...prev, minRating: rating, page: 1 }));
  };

  const setClassFormat = (format: string) => {
    setFilters((prev) => ({ ...prev, classFormat: format, page: 1 }));
  };

  const setSortBy = (sort: FilterState['sortBy']) => {
    setFilters((prev) => ({ ...prev, sortBy: sort }));
  };

  const setPage = (page: number) => {
    setFilters((prev) => ({ ...prev, page }));
  };

  const setItemsPerPage = (limit: number) => {
    setFilters((prev) => ({ ...prev, itemsPerPage: limit, page: 1 }));
  };

  const resetFilters = () => {
    setFilters(initialFilters);
  };

  const openCourseDetail = (course: Course) => {
    setSelectedCourse(course);
    setIsDetailModalOpen(true);
  };

  const closeCourseDetail = () => {
    setIsDetailModalOpen(false);
    setSelectedCourse(null);
  };

  return (
    <CourseContext.Provider
      value={{
        courses,
        filteredCourses,
        paginatedCourses,
        filters,
        selectedCourse,
        isDetailModalOpen,
        totalResults,
        totalPages,
        allSubjects,
        allGrades,
        setSearchQuery,
        toggleGradeFilter,
        toggleSubjectFilter,
        setPriceRange,
        setMinRating,
        setClassFormat,
        setSortBy,
        setPage,
        setItemsPerPage,
        resetFilters,
        openCourseDetail,
        closeCourseDetail,
        activeFilterCount,
      }}
    >
      {children}
    </CourseContext.Provider>
  );
};

export const useCourses = () => {
  const context = useContext(CourseContext);
  if (!context) {
    throw new Error('useCourses must be used within a CourseProvider');
  }
  return context;
};
