'use client';

import React from 'react';
import { Course } from '@/types';
import { useAuth } from '@/context/AuthContext';
import { useCourses } from '@/context/CourseContext';
import { Star, Bookmark, Check, Users, Clock, ArrowRight, Sparkles } from 'lucide-react';

interface CourseCardProps {
  course: Course;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  const { isCourseSaved, isCourseEnrolled, toggleSaveCourse } = useAuth();
  const { openCourseDetail } = useCourses();

  const isSaved = isCourseSaved(course.id);
  const isEnrolled = isCourseEnrolled(course.id);

  return (
    <div className="glass-card rounded-3xl overflow-hidden border border-slate-200/90 flex flex-col justify-between group transition-all duration-300">
      <div>
        {/* Course Media Container */}
        <div className="relative aspect-video w-full overflow-hidden bg-slate-100">
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-black/20" />

          {/* Badges Top Bar */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
            {course.badge ? (
              <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-brand-600/90 backdrop-blur-md text-white border border-brand-400/40 shadow-sm flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-300 fill-amber-300" />
                {course.badge}
              </span>
            ) : (
              <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-slate-900/70 backdrop-blur-md text-white border border-white/20">
                {course.grade}
              </span>
            )}

            {/* Bookmark Toggle Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggleSaveCourse(course.id);
              }}
              className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-all shadow-md ${
                isSaved
                  ? 'bg-amber-500 text-white shadow-amber-500/30'
                  : 'bg-white/80 text-slate-700 hover:bg-white'
              }`}
              title={isSaved ? 'Remove from saved' : 'Save course'}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-white' : ''}`} />
            </button>
          </div>

          {/* Bottom Card Rating & Grade Overlay */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs font-semibold">
            <span className="bg-slate-900/80 backdrop-blur-md px-2.5 py-0.5 rounded-md border border-white/10">
              {course.grade}
            </span>

            <div className="flex items-center gap-1 bg-slate-900/80 backdrop-blur-md px-2.5 py-0.5 rounded-md border border-white/10 text-amber-400 font-bold">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span>{course.rating}</span>
              <span className="text-slate-300 text-[10px]">({course.reviewCount})</span>
            </div>
          </div>
        </div>

        {/* Content Details */}
        <div className="p-5 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-brand-600 bg-brand-50 px-2.5 py-0.5 rounded-md border border-brand-200">
              {course.subject}
            </span>
            <span className="text-slate-500 font-medium flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {course.duration.split(' ')[0]} {course.duration.split(' ')[1]}
            </span>
          </div>

          <h3
            onClick={() => openCourseDetail(course)}
            className="font-extrabold text-slate-900 text-base leading-snug line-clamp-2 hover:text-brand-600 cursor-pointer transition-colors"
          >
            {course.title}
          </h3>

          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
            {course.description}
          </p>

          {/* Teacher Info */}
          <div className="flex items-center gap-2.5 pt-2 border-t border-slate-100">
            <img
              src={course.teacher.avatar}
              alt={course.teacher.name}
              className="w-7 h-7 rounded-full object-cover ring-2 ring-brand-100"
            />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-slate-800 truncate">
                {course.teacher.name}
              </p>
              <p className="text-[10px] text-slate-400 truncate">
                {course.teacher.title}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Price & Booking CTA */}
      <div className="p-5 pt-0 border-t border-slate-100 mt-2 flex items-center justify-between gap-3">
        <div>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-extrabold text-slate-900 tracking-tight">
              ${course.price}
            </span>
            <span className="text-xs text-slate-400 font-medium">
              /{course.priceUnit}
            </span>
          </div>
          {course.spotsLeft <= 3 && (
            <p className="text-[10px] font-bold text-amber-600">
              ⚡ Only {course.spotsLeft} spots left!
            </p>
          )}
        </div>

        {isEnrolled ? (
          <button
            onClick={() => openCourseDetail(course)}
            className="py-2.5 px-4 rounded-xl font-bold text-xs bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1.5"
          >
            <Check className="w-4 h-4 text-emerald-600" />
            Enrolled
          </button>
        ) : (
          <button
            onClick={() => openCourseDetail(course)}
            className="py-2.5 px-4 rounded-xl font-bold text-xs text-white bg-brand-600 hover:bg-brand-700 shadow-md shadow-brand-500/20 transition-all flex items-center gap-1 group-hover:gap-2"
          >
            <span>Book Course</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
};
