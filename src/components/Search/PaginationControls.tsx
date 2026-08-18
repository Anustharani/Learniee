'use client';

import React from 'react';
import { useCourses } from '@/context/CourseContext';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const PaginationControls: React.FC = () => {
  const {
    filters,
    totalResults,
    totalPages,
    setPage,
    setItemsPerPage,
  } = useCourses();

  if (totalResults === 0) return null;

  const currentPage = filters.page;
  const itemsPerPage = filters.itemsPerPage;

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalResults);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-200/80 text-xs font-medium text-slate-600">
      {/* Result Range Display */}
      <div>
        Showing <span className="font-bold text-slate-900">{startItem}</span> to{' '}
        <span className="font-bold text-slate-900">{endItem}</span> of{' '}
        <span className="font-bold text-slate-900">{totalResults}</span> courses
      </div>

      {/* Pagination Page Switcher Buttons */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setPage(currentPage - 1)}
          disabled={currentPage === 1}
          className="p-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-white transition-colors"
          title="Previous Page"
        >
          <ChevronLeft className="w-4 h-4 text-slate-700" />
        </button>

        <div className="flex items-center gap-1">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
            <button
              key={pageNum}
              onClick={() => setPage(pageNum)}
              className={`w-8 h-8 rounded-xl font-bold transition-all ${
                pageNum === currentPage
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-500/20'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {pageNum}
            </button>
          ))}
        </div>

        <button
          onClick={() => setPage(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="p-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-white transition-colors"
          title="Next Page"
        >
          <ChevronRight className="w-4 h-4 text-slate-700" />
        </button>
      </div>

      {/* Items Per Page Selector */}
      <div className="flex items-center gap-2">
        <span>Per page:</span>
        <select
          value={itemsPerPage}
          onChange={(e) => setItemsPerPage(Number(e.target.value))}
          className="px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500"
        >
          <option value={6}>6 items</option>
          <option value={12}>12 items</option>
          <option value={24}>24 items</option>
        </select>
      </div>
    </div>
  );
};
