import React from 'react';
import { DeviceItem } from '../types';

interface HeaderProps {
  connectedDevice: DeviceItem;
  serviceActive: boolean;
  onOpenProfile: () => void;
  onSelectDevicesTab: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  connectedDevice,
  serviceActive,
  onOpenProfile,
  onSelectDevicesTab,
}) => {
  return (
    <header className="bg-[#1d2022] w-full top-0 sticky bg-[#101415]/80 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] flex items-center justify-between px-5 md:px-10 h-16 z-40 transition-all">
      {/* Brand Title */}
      <div className="flex items-center gap-3">
        <span
          className="material-symbols-outlined text-[#a9c7ff] text-[28px]"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          bluetooth_connected
        </span>
        <h1 className="font-bold text-2xl text-[#a9c7ff] tracking-tight flex items-center gap-2">
          ConnectOS
          <span className="hidden sm:inline-block text-xs font-semibold uppercase tracking-widest text-[#8b91a0] bg-[#272a2c] px-2 py-0.5 rounded border border-white/10">
            Car Mode
          </span>
        </h1>
      </div>

      {/* Status Pills (Desktop & Tablet) */}
      <div className="hidden md:flex items-center gap-4">
        {/* Background Service Status */}
        <div className="flex items-center gap-2 bg-[#272a2c] px-3.5 py-1.5 rounded-full border border-white/5 shadow-sm">
          <span
            className={`w-2.5 h-2.5 rounded-full ${
              serviceActive ? 'bg-[#4edea3] animate-pulse shadow-[0_0_8px_#4edea3]' : 'bg-[#8b91a0]'
            }`}
          ></span>
          <span className="font-mono text-xs font-medium text-[#c0c6d6]">
            Background Service: {serviceActive ? 'Active' : 'Paused'}
          </span>
        </div>

        {/* Device Status */}
        <button
          onClick={onSelectDevicesTab}
          className="flex items-center gap-2 bg-[#3d90ff]/20 hover:bg-[#3d90ff]/30 px-3.5 py-1.5 rounded-full border border-[#3d90ff]/30 transition-all cursor-pointer group"
          title="Manage connected devices"
        >
          <span className="material-symbols-outlined text-[#a9c7ff] text-[18px] group-hover:scale-110 transition-transform">
            smartphone
          </span>
          <span className="font-mono text-xs font-medium text-[#a9c7ff]">
            Connected to {connectedDevice.name}
          </span>
        </button>
      </div>

      {/* User Profile Avatar */}
      <div className="flex items-center gap-2">
        <button
          onClick={onOpenProfile}
          className="w-10 h-10 rounded-full bg-[#323537] hover:bg-[#3e495d] flex items-center justify-center overflow-hidden border border-white/10 transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-md"
          title="Vehicle & Profile Settings"
        >
          <span className="material-symbols-outlined text-[#c0c6d6]">person</span>
        </button>
      </div>
    </header>
  );
};
