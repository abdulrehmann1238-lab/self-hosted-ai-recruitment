import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TopNav } from './TopNav';
import { DemoBanner } from './DemoBanner';
import { ScenarioModal } from './ScenarioModal';
import { CommandPalette } from './CommandPalette';

export const DashboardLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scenarioModalOpen, setScenarioModalOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F7F8F6] flex flex-col font-sans">
      {/* Top Demo Environment Banner */}
      <DemoBanner />

      <div className="flex-1 flex relative">
        {/* Left Sidebar */}
        <Sidebar
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          mobileOpen={mobileOpen}
          setMobileOpen={setMobileOpen}
        />

        {/* Main Content Area */}
        <div
          className={`flex-1 flex flex-col min-w-0 transition-all duration-200 ${
            collapsed ? 'lg:pl-[72px]' : 'lg:pl-[260px]'
          }`}
        >
          {/* Sticky Top Navigation */}
          <TopNav
            setMobileOpen={setMobileOpen}
            openCommandPalette={() => setCommandPaletteOpen(true)}
            openScenarioModal={() => setScenarioModalOpen(true)}
          />

          {/* Page Outlet */}
          <main className="flex-1 p-4 lg:p-8 max-w-7xl w-full mx-auto">
            <Outlet />
          </main>
        </div>
      </div>

      {/* Global Modals */}
      <ScenarioModal
        isOpen={scenarioModalOpen}
        onClose={() => setScenarioModalOpen(false)}
      />

      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        openScenarioModal={() => setScenarioModalOpen(true)}
      />
    </div>
  );
};
