'use client';

import React from 'react';
import { User } from '@/types';
import { BookOpen, Bookmark, Clock, Video, Sparkles } from 'lucide-react';

interface StatsOverviewProps {
  user: User;
}

export const StatsOverview: React.FC<StatsOverviewProps> = ({ user }) => {
  const enrolledCount = user.enrolledCourseIds.length;
  const savedCount = user.savedCourseIds.length;
  const totalWeeklyHours = enrolledCount * 2; // Estimated 2 hrs per course

  const stats = [
    {
      title: 'Active Enrolments',
      value: enrolledCount,
      subtitle: `${enrolledCount} active course${enrolledCount === 1 ? '' : 's'}`,
      icon: BookOpen,
      iconBg: 'bg-brand-500/10 text-brand-600',
      borderColor: 'border-brand-100',
    },
    {
      title: 'Saved Courses',
      value: savedCount,
      subtitle: 'In your wishlist',
      icon: Bookmark,
      iconBg: 'bg-amber-500/10 text-amber-600',
      borderColor: 'border-amber-100',
    },
    {
      title: 'Weekly Learning',
      value: `${totalWeeklyHours} hrs`,
      subtitle: 'Live interactive classes',
      icon: Clock,
      iconBg: 'bg-tealAccent-500/10 text-tealAccent-600',
      borderColor: 'border-tealAccent-100',
    },
    {
      title: 'Next Live Session',
      value: enrolledCount > 0 ? 'Today @ 4:30 PM' : 'No class scheduled',
      subtitle: enrolledCount > 0 ? 'Python Game Coding' : 'Browse courses to enroll',
      icon: Video,
      iconBg: 'bg-emerald-500/10 text-emerald-600',
      borderColor: 'border-emerald-100',
      isLive: enrolledCount > 0,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, idx) => {
        const Icon = stat.icon;
        return (
          <div
            key={idx}
            className={`glass-card p-5 rounded-2xl border ${stat.borderColor} flex items-center gap-4`}
          >
            <div className={`w-12 h-12 rounded-2xl ${stat.iconBg} flex items-center justify-center shrink-0`}>
              <Icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
                {stat.title}
                {stat.isLive && (
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-live" />
                )}
              </p>
              <p className="text-xl font-extrabold text-slate-900 mt-0.5 tracking-tight">
                {stat.value}
              </p>
              <p className="text-[11px] text-slate-400 font-medium">
                {stat.subtitle}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};
