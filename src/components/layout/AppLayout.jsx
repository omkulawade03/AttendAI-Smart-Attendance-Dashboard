import React from 'react';
import { Outlet } from 'react-router-dom';
import { GlassNavbar } from './GlassNavbar';
import { GlassSidebar } from './GlassSidebar';

export const AppLayout = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex relative overflow-x-hidden">
      {/* Background Glowing Ambient Orbs */}
      <div className="bg-glow-blob-1" />
      <div className="bg-glow-blob-2" />

      {/* Sidebar */}
      <GlassSidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 z-10">
        <GlassNavbar />
        <main className="flex-1 p-4 md:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};