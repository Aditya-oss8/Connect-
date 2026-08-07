import React from 'react';
import { TabType } from '../types';

interface BottomNavBarProps {
  currentTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({ currentTab, onTabChange }) => {
  const tabs: { id: TabType; label: string; icon: string }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: 'grid_view' },
    { id: 'devices', label: 'Devices', icon: 'devices' },
    { id: 'services', label: 'Services', icon: 'share_reviews' },
    { id: 'settings', label: 'Settings', icon: 'settings' },
  ];

  return (
    <>
      {/* Mobile Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 w-full z-40 rounded-t-xl bg-[#191c1e]/90 backdrop-blur-2xl border-t border-white/10 shadow-[0_-8px_32px_0_rgba(0,0,0,0.3)] flex justify-around items-center px-4 pb-6 pt-3 md:hidden">
        {tabs.map((tab) => {
          const isActive = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center justify-center transition-all duration-200 px-4 py-1.5 rounded-full cursor-pointer active:scale-90 ${
                isActive
                  ? 'bg-[#3d90ff] text-[#002957] font-semibold shadow-[0_0_15px_rgba(61,144,255,0.4)]'
                  : 'text-[#aeb9d0] hover:bg-[#3e495d]/50'
              }`}
            >
              <span
                className="material-symbols-outlined text-[22px] mb-0.5"
                style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
              >
                {tab.icon}
              </span>
              <span className="font-sans text-[11px] uppercase tracking-wider font-semibold">
                {tab.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Desktop Floating Navigation Bar (or Tab Switcher) */}
      <div className="hidden md:flex fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-[#191c1e]/85 backdrop-blur-2xl border border-white/10 px-3 py-2 rounded-full shadow-[0_8px_32px_0_rgba(0,0,0,0.4)] items-center gap-2">
        {tabs.map((tab) => {
          const isActive = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-[#3d90ff] text-[#002957] font-bold shadow-[0_0_20px_rgba(61,144,255,0.4)] scale-105'
                  : 'text-[#c0c6d6] hover:text-white hover:bg-white/5'
              }`}
            >
              <span
                className="material-symbols-outlined text-[20px]"
                style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
              >
                {tab.icon}
              </span>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </>
  );
};
