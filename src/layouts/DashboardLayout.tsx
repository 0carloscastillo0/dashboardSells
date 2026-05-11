/**
 * DashboardLayout
 * Main layout wrapper for the dashboard. Contains the fixed header and main content area.
 * Provides consistent structure across all dashboard pages.
 */

import type { ReactNode } from 'react';
import { Header } from '../components/layout/Header';

interface DashboardLayoutProps {
  children: ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Header />
      <main className="pt-20 p-6 max-w-7xl mx-auto">
        {children}
      </main>
    </div>
  );
}