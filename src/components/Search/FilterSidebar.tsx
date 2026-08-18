'use client';

import React from 'react';
import { useCourses } from '@/context/CourseContext';
import {
  Filter,
  RotateCcw,
  Search,
  Star,
  GraduationCap,
  BookOpen,
  DollarSign,
  Video,
  X
} from 'lucide-react';

interface FilterSidebarProps {
  onCloseMobile?: () => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({ onCloseMobile }) => {
  const {
    filters,
    allSubjects,
    allGrades,
    toggleGradeFilter,
    toggleSubjectFilter,
    setPriceRange,
    setMinRating,
    setClassFormat,
    resetFilters,
    activeFilterCount,
    setSearchQuery,
  } = useCourses();

  return (
    <aside className="w-full bg-white rounded-3xl border border-slate-200/90 p-5 space-y-6 shadow-sm">
      {/* Sidebar Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center font-bold">
            <Filter className="w-4 h-4" />
          </div>
          <h2 className="font-extrabold text-slate-900 text-base">Course Filters</h2>
          {activeFilterCount > 0 && (
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-brand-600 text-white">
              {activeFilterCount}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {activeFilterCount > 0 && (
            <button
              onClick={resetFilters}
              className="flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-700 hover:underline"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          )}

          {onCloseMobile && (
            <button
              onClick={onCloseMobile}
              className="lg:hidden p-1 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* 1. Grade Level Filter */}
      <div className="space-y-2.5">
        <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
          <GraduationCap className="w-4 h-4 text-brand-600" />
          Grade Level
        </label>
        <div className="space-y-1.5">
          {allGrades.map((grade) => {
            const isChecked = filters.selectedGrades.includes(grade);
            return (
              <label
                key={grade}
                className={`flex items-center gap-2.5 p-2 rounded-xl text-xs font-medium cursor-pointer transition-colors ${
                  isChecked
                    ? 'bg-brand-50 text-brand-800 font-semibold border border-brand-200'
                    : 'text-slate-700 hover:bg-slate-50 border border-transparent'
                }`}
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleGradeFilter(grade)}
                  className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500 border-slate-300"
                />
                <span>{grade}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* 2. Subject Filter */}
      <div className="space-y-2.5 pt-4 border-t border-slate-100">
        <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
          <BookOpen className="w-4 h-4 text-brand-600" />
          Subject Category
        </label>
        <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
          {allSubjects.map((subject) => {
            const isChecked = filters.selectedSubjects.includes(subject);
            return (
              <label
                key={subject}
                className={`flex items-center justify-between p-2 rounded-xl text-xs font-medium cursor-pointer transition-colors ${
                  isChecked
                    ? 'bg-brand-50 text-brand-800 font-semibold border border-brand-200'
                    : 'text-slate-700 hover:bg-slate-50 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleSubjectFilter(subject)}
                    className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500 border-slate-300"
                  />
                  <span>{subject}</span>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* 3. Price Range Filter */}
      <div className="space-y-3 pt-4 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
            <DollarSign className="w-4 h-4 text-brand-600" />
            Max Monthly Price
          </label>
          <span className="text-xs font-extrabold text-brand-600 bg-brand-50 px-2 py-0.5 rounded-md border border-brand-200">
            ${filters.priceRange[1]}/mo
          </span>
        </div>
        <input
          type="range"
          min="50"
          max="300"
          step="10"
          value={filters.priceRange[1]}
          onChange={(e) => setPriceRange([filters.priceRange[0], Number(e.target.value)])}
          className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-brand-600"
        />
        <div className="flex justify-between text-[11px] text-slate-400 font-medium">
          <span>$50/mo</span>
          <span>$150/mo</span>
          <span>$300/mo</span>
        </div>
      </div>

      {/* 4. Minimum Teacher Rating Filter */}
      <div className="space-y-2.5 pt-4 border-t border-slate-100">
        <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
          <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
          Minimum Rating
        </label>
        <div className="grid grid-cols-4 gap-1.5">
          {[0, 4.5, 4.8, 4.9].map((rating) => (
            <button
              key={rating}
              onClick={() => setMinRating(rating)}
              className={`py-1.5 px-2 rounded-xl text-xs font-bold transition-all border ${
                filters.minRating === rating
                  ? 'bg-amber-50 text-amber-900 border-amber-300 shadow-xs'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {rating === 0 ? 'Any' : `${rating}★`}
            </button>
          ))}
        </div>
      </div>

      {/* 5. Class Format Filter */}
      <div className="space-y-2.5 pt-4 border-t border-slate-100">
        <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
          <Video className="w-4 h-4 text-brand-600" />
          Format / Mode
        </label>
        <div className="grid grid-cols-2 gap-1.5">
          {['All', 'Live Group', '1-on-1', 'Self-Paced'].map((fmt) => (
            <button
              key={fmt}
              onClick={() => setClassFormat(fmt)}
              className={`py-1.5 px-2.5 rounded-xl text-xs font-bold text-center transition-all border ${
                filters.classFormat === fmt
                  ? 'bg-brand-600 text-white border-brand-600 shadow-sm'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {fmt}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
};
