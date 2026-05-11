/**
 * DashboardPage
 * Main dashboard page that renders all four sections:
 * 1. Acquisition & Funnel
 * 2. Sales Performance
 * 3. Operational Efficiency
 * 4. Customer Support Health
 * Handles loading state and error display.
 */

import { useDashboardStore } from '../stores/dashboardStore';
import { useMetrics } from '../hooks/useMetrics';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { AcquisitionSection } from '../features/acquisition/AcquisitionSection';
import { SalesSection } from '../features/sales/SalesSection';
import { OperationsSection } from '../features/operations/OperationsSection';
import { SupportSection } from '../features/support/SupportSection';
import { Loader2 } from 'lucide-react';

export function DashboardPage() {
  const { theme } = useDashboardStore();
  const { dataset, currentDays, previousDays, isLoading, error } = useMetrics();

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-96">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
        </div>
      </DashboardLayout>
    );
  }

  if (error || !dataset || currentDays.length === 0) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <p className="text-red-600 dark:text-red-400 mb-2">Error loading data</p>
            <p className="text-gray-500 dark:text-gray-400">{error || 'No data available'}</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <AcquisitionSection currentDays={currentDays} previousDays={previousDays} dataset={dataset} />
      <SalesSection currentDays={currentDays} previousDays={previousDays} dataset={dataset} />
      <OperationsSection currentDays={currentDays} previousDays={previousDays} dataset={dataset} />
      <SupportSection currentDays={currentDays} previousDays={previousDays} dataset={dataset} />
    </DashboardLayout>
  );
}