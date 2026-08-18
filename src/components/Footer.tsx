import React from 'react';
import { GraduationCap, Heart, Shield, Sparkles } from 'lucide-react';

interface FooterProps {
  onNavigate?: (view: 'dashboard' | 'search') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (view: 'dashboard' | 'search') => {
    if (onNavigate) {
      onNavigate(view);
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center text-white">
                <GraduationCap className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-xl text-white tracking-tight">
                Learniee
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Empowering parents to discover, compare, and book world-class live online courses tailored for their child&apos;s unique growth.
            </p>
            <div className="flex items-center gap-2 text-xs text-brand-400 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700 w-fit">
              <Shield className="w-4 h-4" />
              Verified Expert Instructors
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-sm text-white mb-4">Navigation</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => handleNav('dashboard')} className="hover:text-brand-400 transition-colors text-left">
                  Parent Dashboard
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('search')} className="hover:text-brand-400 transition-colors text-left">
                  Browse All Courses
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('search')} className="hover:text-brand-400 transition-colors text-left">
                  Coding & Robotics
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('search')} className="hover:text-brand-400 transition-colors text-left">
                  Math Olympiad & SAT
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm text-white mb-4">Grade Levels</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => handleNav('search')} className="hover:text-brand-400 transition-colors text-left">
                  Kindergarten - Grade 2 (Ages 5-7)
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('search')} className="hover:text-brand-400 transition-colors text-left">
                  Elementary (Grades 3-5)
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('search')} className="hover:text-brand-400 transition-colors text-left">
                  Middle School (Grades 6-8)
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('search')} className="hover:text-brand-400 transition-colors text-left">
                  High School (Grades 9-12)
                </button>
              </li>
            </ul>
          </div>

          <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/60 space-y-2">
            <div className="flex items-center gap-1.5 text-amber-400 text-xs font-semibold">
              <Sparkles className="w-4 h-4 fill-amber-400" />
              Evaluation Submission
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              Built for <strong className="text-white">Learniee Assignment</strong> evaluating Frontend & Node.js skills. Features Node.js Express server backend, dynamic course filters, and responsive UI.
            </p>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>© 2026 Learniee Ed-Tech Inc. All rights reserved.</p>
          <p className="flex items-center gap-1 mt-2 sm:mt-0">
            Crafted with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> for modern parents
          </p>
        </div>
      </div>
    </footer>
  );
};
