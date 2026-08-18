import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { CourseProvider } from '@/context/CourseContext';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CourseDetailModal } from '@/components/Search/CourseDetailModal';

export const metadata: Metadata = {
  title: 'Learniee | Parent Dashboard & Course Search',
  description: 'Search, compare, and book live online courses for your child with verified expert educators.',
  keywords: ['edtech', 'parent dashboard', 'kids courses', 'online learning', 'coding for kids', 'math olympiad'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 flex flex-col min-h-screen">
        <AuthProvider>
          <CourseProvider>
            <Navbar />
            <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
              {children}
            </main>
            <Footer />
            <CourseDetailModal />
          </CourseProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
