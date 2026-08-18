import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useCourses } from '../context/CourseContext';
import { ParentProfileCard } from '../components/Dashboard/ParentProfileCard';
import { StatsOverview } from '../components/Dashboard/StatsOverview';
import { EnrolledCoursesGrid } from '../components/Dashboard/EnrolledCoursesGrid';
import { CourseCard } from '../components/Search/CourseCard';
import { Sparkles, BookOpen, Bookmark, ArrowRight, Search } from 'lucide-react';

interface DashboardPageProps {
  onNavigateToSearch: () => void;
}

export default function DashboardPage({ onNavigateToSearch }: DashboardPageProps) {
  const { user, isAuthenticated, quickDemoLogin } = useAuth();
  const { courses } = useCourses();

  if (!isAuthenticated || !user) {
    return (
      <div className="space-y-10 py-6">
        <div className="relative rounded-3xl bg-gradient-to-r from-brand-900 via-brand-800 to-indigo-900 text-white p-8 sm:p-12 overflow-hidden shadow-xl">
          <div className="max-w-2xl space-y-4 relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/10 border border-white/20 text-brand-200">
              <Sparkles className="w-4 h-4 text-amber-400 fill-amber-400" />
              Welcome to Learniee
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Empowering Parents to Find the Best Live Courses for Their Child.
            </h1>
            <p className="text-sm sm:text-base text-brand-100 leading-relaxed">
              Explore small-group live online classes in Coding, Math Olympiad, Science, Public Speaking, and Art taught by verified expert educators.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={quickDemoLogin}
                className="px-6 py-3 rounded-2xl font-bold text-sm bg-amber-400 text-amber-950 hover:bg-amber-300 shadow-lg shadow-amber-400/20 transition-all flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 fill-amber-950" />
                ⚡ Try Quick Demo Login (Sarah Jenkins)
              </button>

              <button
                onClick={onNavigateToSearch}
                className="px-6 py-3 rounded-2xl font-bold text-sm bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all flex items-center gap-2"
              >
                <Search className="w-4 h-4" />
                Browse Course Catalog
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                Featured Live Courses
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Top rated classes loved by parents and students
              </p>
            </div>
            <button
              onClick={onNavigateToSearch}
              className="text-xs font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1"
            >
              <span>View All Courses</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.slice(0, 3).map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const savedCourses = courses.filter((c) => user.savedCourseIds.includes(c.id));
  const recommendedCourses = courses.filter(
    (c) => c.grade === user.childGrade && !user.enrolledCourseIds.includes(c.id)
  );

  return (
    <div className="space-y-10">
      <ParentProfileCard user={user} onNavigateToSearch={onNavigateToSearch} />
      <StatsOverview user={user} />

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-brand-600" />
              {user.childName}&apos;s Active Enrolments
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Track progress, view schedule, and access live classroom links
            </p>
          </div>
          <button
            onClick={onNavigateToSearch}
            className="text-xs font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1"
          >
            <span>Browse More Courses</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <EnrolledCoursesGrid enrolledCourseIds={user.enrolledCourseIds} onNavigateToSearch={onNavigateToSearch} />
      </section>

      {savedCourses.length > 0 && (
        <section className="space-y-4 pt-4 border-t border-slate-200/80">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
                <Bookmark className="w-5 h-5 text-amber-500 fill-amber-500" />
                Saved Wishlist Courses ({savedCourses.length})
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Courses you bookmarked to review or enroll later
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </section>
      )}

      <section className="space-y-4 pt-4 border-t border-slate-200/80">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-brand-600" />
              Recommended for {user.childName} ({user.childGrade})
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Hand-picked courses tailored for your child&apos;s grade & learning interests
            </p>
          </div>
          <button
            onClick={onNavigateToSearch}
            className="text-xs font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1"
          >
            <span>See Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {(recommendedCourses.length > 0 ? recommendedCourses : courses).slice(0, 3).map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>
    </div>
  );
}
