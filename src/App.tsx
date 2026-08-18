import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { CourseProvider } from './context/CourseContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import DashboardPage from './pages/DashboardPage';
import SearchPage from './pages/SearchPage';
import { CourseDetailModal } from './components/Search/CourseDetailModal';

export default function App() {
  const [currentView, setCurrentView] = useState<'dashboard' | 'search'>('dashboard');

  return (
    <AuthProvider>
      <CourseProvider>
        <div className="bg-slate-50 text-slate-900 flex flex-col min-h-screen">
          <Navbar currentView={currentView} onNavigate={setCurrentView} />
          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {currentView === 'dashboard' ? (
              <DashboardPage onNavigateToSearch={() => setCurrentView('search')} />
            ) : (
              <SearchPage />
            )}
          </main>
          <Footer onNavigate={setCurrentView} />
          <CourseDetailModal />
        </div>
      </CourseProvider>
    </AuthProvider>
  );
}
