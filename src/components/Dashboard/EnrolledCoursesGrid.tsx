'use client';

import React from 'react';
import { Course } from '../../types';
import { useCourses } from '../../context/CourseContext';
import { PlayCircle, Calendar, Star, Video, Award } from 'lucide-react';

interface EnrolledCoursesGridProps {
  enrolledCourseIds: string[];
  onNavigateToSearch?: () => void;
}

export const EnrolledCoursesGrid: React.FC<EnrolledCoursesGridProps> = ({ enrolledCourseIds, onNavigateToSearch }) => {
  const { courses, openCourseDetail } = useCourses();

  const enrolledCourses = courses.filter((c) => enrolledCourseIds.includes(c.id));

  if (enrolledCourses.length === 0) {
    return (
      <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl p-8 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center mx-auto">
          <Award className="w-8 h-8" />
        </div>
        <div className="max-w-md mx-auto">
          <h3 className="text-lg font-bold text-slate-800">No Enrolled Courses Yet</h3>
          <p className="text-xs text-slate-500 mt-1">
            Browse our curated catalog of live online courses to get your child started on their learning adventure!
          </p>
        </div>
        <button
          onClick={onNavigateToSearch}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-xs text-white bg-brand-600 hover:bg-brand-700 shadow-md shadow-brand-500/20 transition-all"
        >
          Browse Course Catalog
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {enrolledCourses.map((course, idx) => {
        const progressPercent = idx === 0 ? 60 : 35;
        const completedSessions = idx === 0 ? 5 : 3;
        const totalSessions = 8;

        return (
          <div
            key={course.id}
            className="glass-card rounded-3xl overflow-hidden border border-slate-200/80 p-5 flex flex-col justify-between space-y-4"
          >
            <div className="flex gap-4">
              <img
                src={course.thumbnail}
                alt={course.title}
                className="w-24 h-24 rounded-2xl object-cover shrink-0 shadow-sm"
              />
              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-brand-50 text-brand-700 border border-brand-200">
                    {course.subject}
                  </span>
                  <span className="flex items-center gap-1 text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md">
                    <Star className="w-3 h-3 fill-amber-500" />
                    {course.rating}
                  </span>
                </div>
                <h3
                  onClick={() => openCourseDetail(course)}
                  className="font-bold text-base text-slate-900 truncate hover:text-brand-600 cursor-pointer transition-colors"
                >
                  {course.title}
                </h3>
                <p className="text-xs text-slate-500 flex items-center gap-1.5">
                  <img
                    src={course.teacher.avatar}
                    alt={course.teacher.name}
                    className="w-4 h-4 rounded-full object-cover"
                  />
                  <span>{course.teacher.name}</span>
                </p>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200/70 p-3 rounded-2xl flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 text-slate-700">
                <Calendar className="w-4 h-4 text-brand-600 shrink-0" />
                <span className="font-semibold">{course.schedule}</span>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                <Video className="w-3 h-3" /> Live
              </span>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold text-slate-600">
                <span>Course Progress</span>
                <span className="text-brand-600">{completedSessions}/{totalSessions} sessions ({progressPercent}%)</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-brand-600 to-tealAccent-500 rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1 border-t border-slate-100">
              <button
                onClick={() => openCourseDetail(course)}
                className="flex-1 py-2 px-3 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors text-center"
              >
                View Syllabus & Details
              </button>
              <button
                onClick={() => alert(`Launching live virtual classroom for ${course.title}!`)}
                className="flex-1 py-2 px-3 rounded-xl font-bold text-xs text-white bg-emerald-600 hover:bg-emerald-700 shadow-md shadow-emerald-500/20 transition-all flex items-center justify-center gap-1.5"
              >
                <PlayCircle className="w-4 h-4" />
                Join Class
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};
