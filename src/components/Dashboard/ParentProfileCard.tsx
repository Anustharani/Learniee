'use client';

import React from 'react';
import { User } from '../types';
import { Sparkles, Search, GraduationCap, BookOpen } from 'lucide-react';

interface ParentProfileCardProps {
  user: User;
  onNavigateToSearch?: () => void;
}

export const ParentProfileCard: React.FC<ParentProfileCardProps> = ({ user, onNavigateToSearch }) => {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-900 via-brand-800 to-indigo-900 text-white p-6 sm:p-8 shadow-xl shadow-brand-950/10 border border-brand-700/50">
      <div className="absolute -top-12 -right-12 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-tealAccent-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-start sm:items-center gap-4 sm:gap-6">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover ring-4 ring-white/20 shadow-md shrink-0"
          />
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/10 text-brand-200 border border-white/15">
                <Sparkles className="w-3 h-3 text-amber-400 fill-amber-400" /> Parent Portal
              </span>
              <span className="text-xs text-brand-300">Logged In</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Welcome back, {user.name}!
            </h1>
            <p className="text-sm text-brand-100 mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>Managing learning plan for <strong className="text-white underline decoration-brand-400 decoration-2">{user.childName}</strong></span>
              <span className="inline-flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-md bg-brand-700/80 text-tealAccent-100 font-semibold border border-brand-600">
                <GraduationCap className="w-3.5 h-3.5" />
                {user.childGrade}
              </span>
            </p>
          </div>
        </div>

        <div className="w-full md:w-auto flex flex-col sm:flex-row gap-3 pt-2 md:pt-0">
          <button
            onClick={onNavigateToSearch}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm bg-gradient-to-r from-tealAccent-500 to-tealAccent-600 text-slate-950 hover:from-tealAccent-400 hover:to-tealAccent-500 shadow-lg shadow-tealAccent-500/25 transition-all hover:scale-[1.02] shrink-0"
          >
            <Search className="w-4 h-4" />
            Explore Courses for {user.childName.split(' ')[0]}
          </button>
        </div>
      </div>

      {user.interests && user.interests.length > 0 && (
        <div className="relative z-10 mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-brand-200 flex items-center gap-1 mr-1">
            <BookOpen className="w-3.5 h-3.5 text-brand-300" />
            {user.childName}&apos;s Preferred Subjects:
          </span>
          {user.interests.map((interest) => (
            <button
              key={interest}
              onClick={onNavigateToSearch}
              className="text-xs px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium transition-colors border border-white/10"
            >
              {interest}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
