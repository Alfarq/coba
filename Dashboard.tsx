import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { StatsCards } from './StatsCards';
import { ChartSection } from './ChartSection';
import { RecentActivity } from './RecentActivity';

export function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(true)} />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-6">
            <div>
              <h1 className="text-gray-900 mb-2">Dashboard</h1>
              <p className="text-gray-600">Selamat datang kembali! Berikut ringkasan aktivitas Anda.</p>
            </div>

            <StatsCards />
            <ChartSection />
            <RecentActivity />
          </div>
        </main>
      </div>
    </div>
  );
}
