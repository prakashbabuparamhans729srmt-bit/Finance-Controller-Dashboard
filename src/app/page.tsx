"use client"

import { DashboardSidebar } from '@/components/dashboard/dashboard-sidebar';
import { MetricCards } from '@/components/dashboard/metric-cards';
import { RBIStats } from '@/components/dashboard/rbi-stats';
import { BankTable } from '@/components/dashboard/bank-table';
import { NPATrendChart } from '@/components/dashboard/npa-trend-chart';
import { SectorLoanChart } from '@/components/dashboard/sector-loan-chart';
import { AlertsSection } from '@/components/dashboard/alerts-section';
import { BranchPerformance } from '@/components/dashboard/branch-performance';
import { GeographicView } from '@/components/dashboard/geographic-view';
import { QuickActions } from '@/components/dashboard/quick-actions';
import { TopNav } from '@/components/dashboard/top-nav';
import { PrioritySectorTable } from '@/components/dashboard/priority-sector-table';
import { BankGroupTable } from '@/components/dashboard/bank-group-table';
import { GrowthMetrics } from '@/components/dashboard/growth-metrics';
import { DataEntryForm } from '@/components/dashboard/data-entry-form';
import { DigitalTransactions } from '@/components/dashboard/digital-transactions';
import { FraudVillageTracker } from '@/components/dashboard/fraud-village-tracker';
import { Toaster } from '@/components/ui/toaster';

export default function Home() {
  return (
    <div className="flex min-h-screen bg-background text-foreground selection:bg-primary/30">
      {/* Sidebar - Visible on large screens */}
      <DashboardSidebar />
      
      <main className="flex-1 p-4 md:p-8 space-y-10 overflow-y-auto max-h-screen custom-scrollbar">
        {/* 1. Top Header & Navigation Bar (From Diagram) */}
        <TopNav />

        {/* 2. Growth Indicators Quick View */}
        <GrowthMetrics />

        {/* 3. RBI मुख्यालय विशेष (Stats Row) */}
        <div className="animate-in fade-in slide-in-from-top-4 duration-500">
          <RBIStats />
        </div>

        {/* 4. Primary Metrics (Top Cards) */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <MetricCards />
        </div>

        {/* 5. Geographic View & Alerts Section */}
        <div className="grid grid-cols-1 xl:grid-cols-5 gap-8">
          <div className="xl:col-span-3">
            <GeographicView />
          </div>
          <div className="xl:col-span-2">
            <AlertsSection />
          </div>
        </div>

        {/* 6. Fraud Alerts & Village Tracker Section */}
        <FraudVillageTracker />

        {/* 7. Comparison Tables (Priority Sector & Bank Group) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <PrioritySectorTable />
          <BankGroupTable />
        </div>

        {/* 8. Digital Transactions & Sector Distribution */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <DigitalTransactions />
          <SectorLoanChart />
        </div>

        {/* 9. NPA Trend Line Chart */}
        <div className="grid grid-cols-1">
          <NPATrendChart />
        </div>

        {/* 10. Main Bank Performance Table */}
        <div className="rounded-3xl border border-white/5 overflow-hidden shadow-2xl glass-card">
          <BankTable />
        </div>

        {/* 11. Branch Performance (Top 5 & Bottom 5) */}
        <BranchPerformance />

        {/* 12. Bank Data Entry Form */}
        <DataEntryForm />

        {/* 13. Quick Action Buttons */}
        <QuickActions />

        <footer className="pt-12 pb-6 border-t border-white/5 text-center text-muted-foreground text-[10px] font-black tracking-widest uppercase opacity-50">
          <p>© 2026 वित्त नियंत्रक - उन्नत वित्तीय संस्थान निगरानी प्रणाली</p>
        </footer>
      </main>
      <Toaster />
    </div>
  );
}