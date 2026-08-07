import React, { useState } from 'react';
import { DeviceItem } from '../types';

interface DevicesViewProps {
  devices: DeviceItem[];
  onToggleConnect: (id: string) => void;
  onAddDevice: (newDevice: DeviceItem) => void;
}

export const DevicesView: React.FC<DevicesViewProps> = ({
  devices,
  onToggleConnect,
  onAddDevice,
}) => {
  const [isScanning, setIsScanning] = useState(false);
  const [filter, setFilter] = useState<string>('all');

  const handleScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      // Simulate discovering a new peripheral if not already added
      const exists = devices.some((d) => d.name.includes('Tesla key card'));
      if (!exists) {
        onAddDevice({
          id: `d-${Date.now()}`,
          name: 'Tesla Key Fob / NFC Card',
          category: 'sensors',
          connected: false,
          battery: 98,
          signal: 70,
          lastSync: 'Discovered',
          macAddress: '88:44:22:11:00:FF',
        });
      }
    }, 2000);
  };

  const filteredDevices = devices.filter((d) => {
    if (filter === 'all') return true;
    if (filter === 'connected') return d.connected;
    if (filter === 'phone') return d.category === 'phone' || d.category === 'watch';
    if (filter === 'car') return d.category === 'obd' || d.category === 'sensors';
    return true;
  });

  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col gap-6 animate-fadeIn pb-10">
      {/* View Title & Action Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 glass-panel p-5 rounded-2xl border border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#3d90ff] text-[28px]">
              devices
            </span>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Connected Devices
            </h2>
          </div>
          <p className="text-sm text-[#c0c6d6] mt-1">
            Manage Bluetooth peripherals, smartphone links, CAN bus OBD-II, and cockpits.
          </p>
        </div>

        <button
          onClick={handleScan}
          disabled={isScanning}
          className="flex items-center gap-2 bg-[#3d90ff] hover:bg-[#2575e6] text-[#002957] font-bold px-5 py-2.5 rounded-full transition-all cursor-pointer shadow-lg active:scale-95 disabled:opacity-50"
        >
          <span
            className={`material-symbols-outlined text-[20px] ${
              isScanning ? 'animate-spin' : ''
            }`}
          >
            {isScanning ? 'sync' : 'bluetooth_searching'}
          </span>
          <span>{isScanning ? 'Scanning Airwaves...' : 'Scan for Devices'}</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {[
          { id: 'all', label: 'All Peripherals' },
          { id: 'connected', label: 'Connected Only' },
          { id: 'phone', label: 'Phones & Wearables' },
          { id: 'car', label: 'Car Hardware & Sensors' },
        ].map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
              filter === f.id
                ? 'bg-[#3d90ff]/20 text-[#a9c7ff] border border-[#3d90ff]/40 shadow-sm'
                : 'bg-[#1d2022] text-[#8b91a0] hover:text-[#c0c6d6] border border-white/5'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Device Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDevices.map((device) => {
          return (
            <div
              key={device.id}
              className={`glass-panel p-5 rounded-2xl border transition-all duration-300 flex flex-col justify-between ${
                device.connected
                  ? 'border-[#3d90ff]/30 bg-[#1d2022]/80 shadow-[0_4px_20px_rgba(0,0,0,0.3)]'
                  : 'border-white/5 bg-[#101415]/60 opacity-75'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center border ${
                        device.connected
                          ? 'bg-[#3d90ff]/20 text-[#a9c7ff] border-[#3d90ff]/30'
                          : 'bg-[#272a2c] text-[#8b91a0] border-white/5'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[26px]">
                        {device.category === 'phone'
                          ? 'smartphone'
                          : device.category === 'watch'
                          ? 'watch'
                          : device.category === 'obd'
                          ? 'car_repair'
                          : device.category === 'audio'
                          ? 'headphones'
                          : 'sensors'}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-base font-bold text-white tracking-tight">
                        {device.name}
                      </h3>
                      <p className="font-mono text-[11px] text-[#8b91a0]">
                        {device.macAddress}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`w-3 h-3 rounded-full ${
                      device.connected
                        ? 'bg-[#4edea3] shadow-[0_0_10px_#4edea3]'
                        : 'bg-[#8b91a0]'
                    }`}
                  ></span>
                </div>

                {/* Metrics: Signal & Battery */}
                <div className="grid grid-cols-2 gap-2 my-4 bg-[#101415]/70 p-3 rounded-xl border border-white/5">
                  <div>
                    <span className="text-[10px] uppercase font-mono text-[#8b91a0] block">
                      Battery
                    </span>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="material-symbols-outlined text-[16px] text-[#4edea3]">
                        battery_charging_full
                      </span>
                      <span className="font-mono text-sm font-semibold text-white">
                        {device.battery}%
                      </span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase font-mono text-[#8b91a0] block">
                      Signal
                    </span>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="material-symbols-outlined text-[16px] text-[#3d90ff]">
                        signal_cellular_alt
                      </span>
                      <span className="font-mono text-sm font-semibold text-white">
                        {device.signal}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="flex items-center justify-between pt-3 border-t border-white/5 mt-2">
                <span className="text-xs text-[#8b91a0] font-mono">
                  {device.lastSync}
                </span>

                <button
                  onClick={() => onToggleConnect(device.id)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    device.connected
                      ? 'bg-[#ffb4ab]/20 text-[#ffb4ab] hover:bg-[#ffb4ab]/30 border border-[#ffb4ab]/30'
                      : 'bg-[#3d90ff] text-[#002957] hover:bg-[#2575e6]'
                  }`}
                >
                  {device.connected ? 'Disconnect' : 'Connect'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
