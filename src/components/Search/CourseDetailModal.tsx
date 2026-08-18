'use client';

import React, { useState } from 'react';
import { Course } from '@/types';
import { useAuth } from '@/context/AuthContext';
import { useCourses } from '@/context/CourseContext';
import {
  X,
  Star,
  CheckCircle2,
  Calendar,
  Clock,
  User,
  BookOpen,
  Award,
  ShieldCheck,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export const CourseDetailModal: React.FC = () => {
  const { user, isAuthenticated, enrollCourse, isCourseEnrolled } = useAuth();
  const { selectedCourse, isDetailModalOpen, closeCourseDetail } = useCourses();
  const [selectedSchedule, setSelectedSchedule] = useState<string>('');
  const [bookingSuccess, setBookingSuccess] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  if (!isDetailModalOpen || !selectedCourse) return null;

  const isEnrolled = isCourseEnrolled(selectedCourse.id);

  const handleEnroll = async () => {
    if (!isAuthenticated || !user) {
      alert('Please log in or sign up to book a course for your child.');
      return;
    }

    setLoading(true);
    const success = await enrollCourse(
      selectedCourse.id,
      selectedSchedule || selectedCourse.schedule
    );
    setLoading(false);

    if (success) {
      setBookingSuccess(true);
      setTimeout(() => {
        setBookingSuccess(false);
      }, 4000);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto"
      onClick={closeCourseDetail}
    >
      <div
        className="bg-white rounded-3xl shadow-2xl border border-slate-100 w-full max-w-3xl overflow-hidden relative my-8 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={closeCourseDetail}
          className="absolute top-4 right-4 p-2 text-white bg-black/40 hover:bg-black/60 rounded-full transition-colors z-20 backdrop-blur-md"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Banner Hero */}
        <div className="relative aspect-video max-h-64 w-full overflow-hidden bg-slate-900">
          <img
            src={selectedCourse.thumbnail}
            alt={selectedCourse.title}
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent" />

          <div className="absolute bottom-6 left-6 right-6 space-y-2 text-white">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-brand-600/90 text-white border border-brand-400/30">
                {selectedCourse.subject}
              </span>
              <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-slate-800/90 text-white border border-white/20">
                {selectedCourse.grade}
              </span>
              <span className="flex items-center gap-1 text-xs font-bold text-amber-400 bg-slate-900/90 px-3 py-1 rounded-full border border-amber-400/30">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                {selectedCourse.rating} ({selectedCourse.reviewCount} parent reviews)
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
              {selectedCourse.title}
            </h2>
          </div>
        </div>

        {/* Success Alert Banner */}
        {bookingSuccess && (
          <div className="bg-emerald-600 text-white p-4 text-center font-bold text-sm flex items-center justify-center gap-2 animate-in slide-in-from-top duration-300">
            <Sparkles className="w-5 h-5 fill-white" />
            <span>Success! Course booked for {user?.childName}. Check your Parent Dashboard!</span>
          </div>
        )}

        {/* Modal Body Content */}
        <div className="p-6 sm:p-8 space-y-8 max-h-[65vh] overflow-y-auto">
          {/* Overview Paragraph */}
          <div className="space-y-3">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-400">
              Course Overview
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed font-normal">
              {selectedCourse.description}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200/70">
                <p className="text-[11px] text-slate-400 font-semibold">Format</p>
                <p className="text-xs font-bold text-slate-800 mt-0.5">{selectedCourse.classFormat}</p>
              </div>
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200/70">
                <p className="text-[11px] text-slate-400 font-semibold">Duration</p>
                <p className="text-xs font-bold text-slate-800 mt-0.5">{selectedCourse.duration}</p>
              </div>
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200/70">
                <p className="text-[11px] text-slate-400 font-semibold">Class Size</p>
                <p className="text-xs font-bold text-slate-800 mt-0.5">Small Group (Max 8)</p>
              </div>
            </div>
          </div>

          {/* Teacher Bio Card */}
          <div className="bg-gradient-to-r from-brand-50 to-indigo-50/50 rounded-2xl p-5 border border-brand-100 flex items-start gap-4">
            <img
              src={selectedCourse.teacher.avatar}
              alt={selectedCourse.teacher.name}
              className="w-14 h-14 rounded-2xl object-cover ring-2 ring-brand-500/20 shadow-sm shrink-0"
            />
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h4 className="font-extrabold text-slate-900 text-base">
                  {selectedCourse.teacher.name}
                </h4>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-brand-200 text-brand-800">
                  Verified Instructor
                </span>
              </div>
              <p className="text-xs text-brand-700 font-semibold">
                {selectedCourse.teacher.title}
              </p>
              <p className="text-xs text-slate-600">
                {selectedCourse.teacher.experience} • Rating: <strong className="text-amber-600">{selectedCourse.teacher.rating}★</strong>
              </p>
            </div>
          </div>

          {/* Syllabus Accordion / Timeline */}
          <div className="space-y-3">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-brand-600" />
              Syllabus & Module Breakdown
            </h3>
            <div className="space-y-2">
              {selectedCourse.syllabus.map((topic, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs font-medium text-slate-800"
                >
                  <span className="w-6 h-6 rounded-lg bg-brand-100 text-brand-700 font-bold flex items-center justify-center shrink-0 text-xs">
                    {i + 1}
                  </span>
                  <div className="pt-0.5">
                    <p className="font-bold text-slate-900">{topic}</p>
                    <p className="text-[11px] text-slate-500">Interactive live coding & guided exercises</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer CTA */}
        <div className="p-6 bg-slate-50 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-xs text-slate-500 font-semibold block">Total Tuition</span>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-extrabold text-slate-900">${selectedCourse.price}</span>
              <span className="text-xs text-slate-500">/{selectedCourse.priceUnit}</span>
            </div>
          </div>

          <div className="w-full sm:w-auto flex items-center gap-3">
            {isEnrolled ? (
              <button
                disabled
                className="w-full sm:w-auto px-8 py-3 rounded-2xl font-bold text-sm bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                Child Already Enrolled
              </button>
            ) : (
              <button
                onClick={handleEnroll}
                disabled={loading}
                className="w-full sm:w-auto px-8 py-3 rounded-2xl font-bold text-sm text-white bg-brand-600 hover:bg-brand-700 shadow-xl shadow-brand-500/25 transition-all flex items-center justify-center gap-2 hover:scale-[1.02]"
              >
                {loading ? (
                  'Processing...'
                ) : (
                  <>
                    <span>Book Course for {user ? user.childName : 'Child'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
