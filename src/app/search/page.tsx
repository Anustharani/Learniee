'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useCourses } from '@/context/CourseContext';
import { FilterSidebar } from '@/components/Search/FilterSidebar';
import { CourseCard } from '@/components/Search/CourseCard';
import { PaginationControls } from '@/components/Search/PaginationControls';
import {
  Search,
  Filter,
  X,
  RotateCcw,
  Sparkles,
  SlidersHorizontal,
  GraduationCap,
  BookOpen
} from 'lucide-react';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const {
    paginatedCourses,
    filteredCourses,
    filters,
    totalResults,
    setSearchQuery,
    toggleGradeFilter,
    toggleSubjectFilter,
    setSortBy,
    resetFilters,
    activeFilterCount,
  } = useCourses();

  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Sync URL query params on load (e.g. ?subject=Coding & Robotics or ?grade=Grades 3-5)
  useEffect(() => {
    const subjectParam = searchParams.get('subject');
    const gradeParam = searchParams.get('grade');
    if (subjectParam && !filters.selectedSubjects.includes(subjectParam)) {
      toggleSubjectFilter(subjectParam);
    }
    if (gradeParam && !filters.selectedGrades.includes(gradeParam)) {
      toggleGradeFilter(gradeParam);
    }
  }, [searchParams]);

  return (
    <div className="space-y-8">
      {/* Page Title Header */}
      <div className="bg-gradient-to-r from-brand-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-lg space-y-3 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/10 text-brand-200 border border-white/15">
            <GraduationCap className="w-4 h-4 text-tealAccent-400" />
            Learniee Course Search Engine
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Find the Perfect Live Class for Your Child
          </h1>
          <p className="text-xs sm:text-sm text-brand-100 leading-relaxed">
            Filter by grade level, subject category, price range, and teacher rating to discover top-rated small-group courses.
          </p>
        </div>
      </div>

      {/* Top Search Input Bar */}
      <div className="relative max-w-4xl mx-auto">
        <div className="relative flex items-center">
          <Search className="w-5 h-5 text-slate-400 absolute left-4" />
          <input
            type="text"
            value={filters.searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by course title, subject, teacher name, or keywords..."
            className="w-full pl-12 pr-10 py-3.5 bg-white border border-slate-200 rounded-2xl text-sm font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
          />
          {filters.searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 p-1 text-slate-400 hover:text-slate-600 rounded-full"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Main Search Grid & Sidebar Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* Desktop Filter Sidebar */}
        <div className="hidden lg:block lg:col-span-1 sticky top-20">
          <FilterSidebar />
        </div>

        {/* Mobile Filter Drawer */}
        {isMobileFilterOpen && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex justify-end lg:hidden animate-in fade-in duration-200">
            <div className="w-full max-w-xs bg-white h-full overflow-y-auto p-4 animate-in slide-in-from-right duration-200">
              <FilterSidebar onCloseMobile={() => setIsMobileFilterOpen(false)} />
            </div>
          </div>
        )}

        {/* Right Results Column */}
        <div className="lg:col-span-3 space-y-6">
          {/* Controls Bar: Result Count + Active Tags + Sorting */}
          <div className="glass-panel p-4 rounded-2xl border border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsMobileFilterOpen(true)}
                className="lg:hidden flex items-center gap-2 px-3 py-1.5 rounded-xl bg-brand-50 text-brand-700 text-xs font-bold border border-brand-200"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
              </button>

              <p className="text-xs font-bold text-slate-700">
                Found <span className="text-brand-600 font-extrabold">{totalResults}</span> course{totalResults === 1 ? '' : 's'}
              </p>
            </div>

            {/* Sorting Dropdown */}
            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              <label className="text-xs font-semibold text-slate-500 shrink-0">Sort by:</label>
              <select
                value={filters.sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500"
              >
                <option value="featured">Featured / Recommended</option>
                <option value="rating-desc">Highest Rating (★)</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="popular">Most Popular</option>
              </select>
            </div>
          </div>

          {/* Active Filter Tags */}
          {activeFilterCount > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-400 font-semibold">Active Filters:</span>

              {filters.searchQuery && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-brand-50 text-brand-800 border border-brand-200">
                  Search: &quot;{filters.searchQuery}&quot;
                  <X
                    className="w-3.5 h-3.5 cursor-pointer hover:text-red-600"
                    onClick={() => setSearchQuery('')}
                  />
                </span>
              )}

              {filters.selectedGrades.map((grade) => (
                <span
                  key={grade}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-brand-50 text-brand-800 border border-brand-200"
                >
                  {grade}
                  <X
                    className="w-3.5 h-3.5 cursor-pointer hover:text-red-600"
                    onClick={() => toggleGradeFilter(grade)}
                  />
                </span>
              ))}

              {filters.selectedSubjects.map((subject) => (
                <span
                  key={subject}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-brand-50 text-brand-800 border border-brand-200"
                >
                  {subject}
                  <X
                    className="w-3.5 h-3.5 cursor-pointer hover:text-red-600"
                    onClick={() => toggleSubjectFilter(subject)}
                  />
                </span>
              ))}

              {filters.minRating > 0 && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200">
                  Rating ≥ {filters.minRating}★
                  <X
                    className="w-3.5 h-3.5 cursor-pointer hover:text-red-600"
                    onClick={() => resetFilters()}
                  />
                </span>
              )}

              <button
                onClick={resetFilters}
                className="text-xs font-bold text-red-600 hover:underline ml-1"
              >
                Clear All
              </button>
            </div>
          )}

          {/* Results Course Cards Grid */}
          {paginatedCourses.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginatedCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            /* Clean No Results State */
            <div className="glass-card rounded-3xl p-10 border-2 border-dashed border-slate-200 text-center space-y-5 my-4">
              <div className="w-16 h-16 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center mx-auto">
                <BookOpen className="w-8 h-8" />
              </div>
              <div className="max-w-md mx-auto space-y-2">
                <h3 className="text-xl font-extrabold text-slate-900">
                  No Courses Found
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  We couldn&apos;t find any courses matching your specific combination of filters. Try broadening your price range or clearing selected subjects.
                </p>
              </div>
              <button
                onClick={resetFilters}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-xs text-white bg-brand-600 hover:bg-brand-700 shadow-md shadow-brand-500/20 transition-all"
              >
                <RotateCcw className="w-4 h-4" />
                Reset All Filters
              </button>
            </div>
          )}

          {/* Pagination Controls */}
          <PaginationControls />
        </div>
      </div>
    </div>
  );
}
