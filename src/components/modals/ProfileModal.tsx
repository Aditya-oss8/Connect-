import React, { useState } from 'react';

interface ProfileModalProps {
  onClose: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({ onClose }) => {
  const [driverName, setDriverName] = useState('Alex Taylor');
  const [vehicleName, setVehicleName] = useState('Tesla Model 3 / Cyber Cockpit');
  const [synced, setSynced] = useState(false);

  const handleSyncData = () => {
    setSynced(true);
    setTimeout(() => setSynced(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
      <div className="glass-panel w-full max-w-2xl rounded-3xl border border-white/10 shadow-[0_16px_48px_rgba(0,0,0,0.6)] overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-6 bg-[#1d2022]/90 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-[#323537] border border-white/10 flex items-center justify-center text-[#a9c7ff] font-bold">
              <span className="material-symbols-outlined text-[28px]">person</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white tracking-tight">
                Driver Profile & Vehicle Diagnostics
              </h2>
              <p className="text-xs text-[#c0c6d6] font-mono">
                ConnectOS Cloud Synchronized Cockpit Profile
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-[#272a2c] hover:bg-[#3e495d] text-[#c0c6d6] hover:text-white flex items-center justify-center transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex flex-col gap-6">
          {/* Driver Info Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-mono uppercase text-[#8b91a0] font-semibold">
                Driver Name
              </label>
              <input
                type="text"
                value={driverName}
                onChange={(e) => setDriverName(e.target.value)}
                className="bg-[#101415] text-white border border-white/10 rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:border-[#3d90ff]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-mono uppercase text-[#8b91a0] font-semibold">
                Vehicle Designation
              </label>
              <input
                type="text"
                value={vehicleName}
                onChange={(e) => setVehicleName(e.target.value)}
                className="bg-[#101415] text-white border border-white/10 rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:border-[#3d90ff]"
              />
            </div>
          </div>

          {/* Vehicle Telemetry Snapshot */}
          <div className="bg-[#101415] p-5 rounded-2xl border border-white/10">
            <span className="text-xs font-mono uppercase text-[#3d90ff] block mb-3 font-semibold">
              OBD-II CAN Bus Telemetry Overview
            </span>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="bg-[#1d2022] p-3 rounded-xl border border-white/5">
                <span className="text-[10px] text-[#8b91a0] font-mono block uppercase">
                  Engine / Motor
                </span>
                <span className="text-sm font-bold text-[#4edea3] font-mono mt-0.5 block">
                  100% Optimal
                </span>
              </div>

              <div className="bg-[#1d2022] p-3 rounded-xl border border-white/5">
                <span className="text-[10px] text-[#8b91a0] font-mono block uppercase">
                  Main Battery
                </span>
                <span className="text-sm font-bold text-[#a9c7ff] font-mono mt-0.5 block">
                  12.8V / 82% SOC
                </span>
              </div>

              <div className="bg-[#1d2022] p-3 rounded-xl border border-white/5">
                <span className="text-[10px] text-[#8b91a0] font-mono block uppercase">
                  Tire Pressure
                </span>
                <span className="text-sm font-bold text-[#4edea3] font-mono mt-0.5 block">
                  34 PSI All
                </span>
              </div>

              <div className="bg-[#1d2022] p-3 rounded-xl border border-white/5">
                <span className="text-[10px] text-[#8b91a0] font-mono block uppercase">
                  Brake Pads
                </span>
                <span className="text-sm font-bold text-[#a9c7ff] font-mono mt-0.5 block">
                  88% Life
                </span>
              </div>
            </div>
          </div>

          {/* Sync Button */}
          <div className="p-4 rounded-2xl bg-[#1d2022] border border-white/5 flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-white">
                Cloud Sync & Backups
              </h4>
              <p className="text-xs text-[#8b91a0]">
                Last cloud synchronization: Today at 08:30 AM
              </p>
            </div>

            <button
              onClick={handleSyncData}
              className="px-4 py-2 rounded-xl bg-[#3d90ff] text-[#002957] font-bold text-xs uppercase cursor-pointer transition-all hover:bg-[#2575e6]"
            >
              {synced ? 'Synced ✓' : 'Sync Now'}
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#1d2022] border-t border-white/10 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl font-semibold text-xs text-white bg-[#3d90ff] text-[#002957] font-bold transition-all cursor-pointer"
          >
            Save Profile
          </button>
        </div>
      </div>
    </div>
  );
};
