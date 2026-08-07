import React, { useState, useEffect } from 'react';
import { AlertItem, DeviceItem, MediaTrack, RouteInfo } from '../types';

interface DashboardViewProps {
  connectedDevice: DeviceItem;
  serviceActive: boolean;
  alerts: AlertItem[];
  route: RouteInfo;
  currentTrack: MediaTrack;
  isPlaying: boolean;
  onTogglePlay: (e: React.MouseEvent) => void;
  onOpenNavigation: () => void;
  onOpenMedia: () => void;
  onOpenPhone: () => void;
  onOpenAlerts: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  connectedDevice,
  serviceActive,
  alerts,
  route,
  currentTrack,
  isPlaying,
  onTogglePlay,
  onOpenNavigation,
  onOpenMedia,
  onOpenPhone,
  onOpenAlerts,
}) => {
  // Live Clock State
  const [timeStr, setTimeStr] = useState<string>('8:32');
  const [ampm, setAmpm] = useState<string>('AM');
  const [dateStr, setDateStr] = useState<string>('Wednesday, Oct 25');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes();
      const currentAmpm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12; // 0 should be 12
      const formattedMin = minutes < 10 ? `0${minutes}` : minutes;

      setTimeStr(`${hours}:${formattedMin}`);
      setAmpm(currentAmpm);

      const options: Intl.DateTimeFormatOptions = {
        weekday: 'long',
        month: 'short',
        day: 'numeric',
      };
      setDateStr(now.toLocaleDateString('en-US', options));
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const unreadAlertsCount = alerts.filter((a) => a.unread).length;

  return (
    <div className="w-full max-w-7xl mx-auto flex flex-col h-full">
      {/* Mobile Status Info (Hidden on Desktop) */}
      <div className="flex flex-col gap-2 md:hidden mb-5">
        <div className="flex items-center gap-2 bg-[#272a2c] px-3.5 py-2 rounded-lg border border-white/5">
          <span
            className={`w-2 h-2 rounded-full ${
              serviceActive ? 'bg-[#4edea3] animate-pulse shadow-[0_0_8px_#4edea3]' : 'bg-[#8b91a0]'
            }`}
          ></span>
          <span className="font-mono text-xs font-medium text-[#c0c6d6]">
            Service {serviceActive ? 'Active' : 'Paused'}
          </span>
        </div>

        <div className="flex items-center gap-2 bg-[#3d90ff]/20 px-3.5 py-2 rounded-lg border border-[#3d90ff]/20">
          <span className="material-symbols-outlined text-[#a9c7ff] text-[18px]">
            smartphone
          </span>
          <span className="font-mono text-xs font-medium text-[#a9c7ff]">
            {connectedDevice.name}
          </span>
        </div>
      </div>

      {/* Bento Grid Layout for Car Mode */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 h-full auto-rows-min md:auto-rows-fr">
        {/* Left Column: Clock & Recent Alerts */}
        <div className="md:col-span-4 flex flex-col gap-4 md:gap-6 h-full">
          {/* Huge Clock Card */}
          <div className="glass-panel glass-panel-hover rounded-2xl p-6 ambient-glow flex flex-col justify-center items-center text-center aspect-square md:aspect-auto md:flex-1 relative overflow-hidden group select-none transition-all duration-300 border border-white/10">
            <div className="absolute inset-0 bg-gradient-to-br from-[#3d90ff]/10 via-transparent to-[#4edea3]/5 opacity-60"></div>

            <div className="relative z-10 flex flex-col items-center">
              <span
                id="digital-clock"
                className="font-bold text-white tracking-tighter drop-shadow-md text-6xl sm:text-7xl md:text-8xl"
                style={{ lineHeight: 1 }}
              >
                {timeStr}
              </span>
              <span className="font-semibold text-xl md:text-2xl text-[#a9c7ff] mt-2 tracking-widest uppercase">
                {ampm}
              </span>
              <span className="text-sm md:text-base text-[#c0c6d6] mt-3 font-medium bg-[#101415]/40 px-3 py-1 rounded-full border border-white/5">
                {dateStr}
              </span>
            </div>

            {/* Subtle Car Status Badge */}
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] text-[#8b91a0] font-mono border-t border-white/5 pt-2">
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px] text-[#4edea3]">
                  check_circle
                </span>
                COCKPIT OK
              </span>
              <span>GPS 3D FIX</span>
            </div>
          </div>

          {/* Simplified Notifications Card */}
          <div
            onClick={onOpenAlerts}
            className="glass-panel glass-panel-hover rounded-2xl p-5 ambient-glow flex-1 flex flex-col cursor-pointer transition-all hover:scale-[1.01] border border-white/10 group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#8b91a0] font-mono">
                  Recent Alerts
                </h2>
                {unreadAlertsCount > 0 && (
                  <span className="bg-[#3d90ff] text-[#002957] font-bold text-[10px] px-1.5 py-0.5 rounded-full">
                    {unreadAlertsCount} NEW
                  </span>
                )}
              </div>
              <span className="material-symbols-outlined text-[#8b91a0] text-[20px] group-hover:text-[#a9c7ff] transition-colors">
                notifications
              </span>
            </div>

            <div className="flex flex-col gap-2.5 overflow-y-auto max-h-[160px] md:max-h-none pr-1">
              {alerts.slice(0, 2).map((alert) => (
                <div
                  key={alert.id}
                  className="flex items-start gap-3 p-3 rounded-xl bg-[#1d2022] hover:bg-[#272a2c] transition-colors border border-white/5"
                >
                  <span
                    className={`material-symbols-outlined text-[22px] mt-0.5 ${
                      alert.type === 'traffic'
                        ? 'text-[#4edea3]'
                        : alert.type === 'mail'
                        ? 'text-[#a9c7ff]'
                        : 'text-[#ffb4ab]'
                    }`}
                  >
                    {alert.icon}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-white truncate">
                        {alert.sender}
                      </p>
                      <span className="text-[10px] text-[#8b91a0] font-mono">
                        {alert.time}
                      </span>
                    </div>
                    <p className="text-xs text-[#c0c6d6] truncate mt-0.5">
                      {alert.message}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Oversized Touch Cards */}
        <div className="md:col-span-8 grid grid-cols-2 grid-rows-2 gap-4 md:gap-6 h-full min-h-[420px]">
          {/* Navigation Tile (Prominent col-span-2) */}
          <button
            onClick={onOpenNavigation}
            className="col-span-2 glass-panel rounded-2xl p-6 active-glow flex items-center justify-between group hover:bg-[#3d90ff]/10 transition-all duration-300 active:scale-[0.99] border border-[#3d90ff]/30 relative overflow-hidden text-left cursor-pointer"
          >
            <div className="absolute right-0 top-0 w-80 h-full bg-gradient-to-l from-[#3d90ff]/15 to-transparent pointer-events-none"></div>

            <div className="flex items-center gap-5 sm:gap-6 relative z-10 min-w-0">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#3d90ff] flex items-center justify-center shadow-lg shadow-[#3d90ff]/30 group-hover:scale-105 transition-transform shrink-0">
                <span
                  className="material-symbols-outlined text-[#002957] text-[36px] sm:text-[42px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  navigation
                </span>
              </div>
              <div className="min-w-0">
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-1 tracking-tight">
                  Navigation
                </h2>
                <p className="text-sm sm:text-base text-[#a9c7ff] font-medium truncate flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#4edea3]"></span>
                  {route.destination} • {route.etaMinutes} min drive ({route.distanceKm} km)
                </p>
              </div>
            </div>

            <span className="material-symbols-outlined text-[#8b91a0] text-[48px] sm:text-[64px] opacity-20 relative z-10 group-hover:opacity-40 transition-opacity hidden sm:block shrink-0">
              map
            </span>
          </button>

          {/* Media Tile */}
          <button
            onClick={onOpenMedia}
            className="glass-panel glass-panel-hover rounded-2xl p-5 md:p-6 ambient-glow flex flex-col items-center justify-center text-center group hover:bg-[#272a2c] transition-all duration-300 active:scale-[0.98] border border-white/10 cursor-pointer relative overflow-hidden"
          >
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#323537] group-hover:bg-[#3e495d] flex items-center justify-center mb-3 transition-colors shadow-md relative">
              <span
                className="material-symbols-outlined text-[#bcc7de] text-[30px] sm:text-[34px] group-hover:text-white transition-colors"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                play_circle
              </span>

              {/* Quick Play/Pause Button on Icon */}
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  onTogglePlay(e);
                }}
                className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-[#3d90ff] text-[#002957] flex items-center justify-center shadow hover:scale-110 transition-transform"
                title={isPlaying ? 'Pause' : 'Play'}
              >
                <span className="material-symbols-outlined text-[16px] font-bold">
                  {isPlaying ? 'pause' : 'play_arrow'}
                </span>
              </div>
            </div>

            <h2 className="text-lg sm:text-xl font-bold text-white mb-1 tracking-tight">
              Media
            </h2>
            <p className="text-xs sm:text-sm text-[#c0c6d6] truncate max-w-full font-medium">
              Spotify • {currentTrack.title}
            </p>
          </button>

          {/* Calls Tile */}
          <button
            onClick={onOpenPhone}
            className="glass-panel glass-panel-hover rounded-2xl p-5 md:p-6 ambient-glow flex flex-col items-center justify-center text-center group hover:bg-[#272a2c] transition-all duration-300 active:scale-[0.98] border border-white/10 cursor-pointer"
          >
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#323537] group-hover:bg-[#3e495d] flex items-center justify-center mb-3 transition-colors shadow-md">
              <span
                className="material-symbols-outlined text-[#bcc7de] text-[30px] sm:text-[34px] group-hover:text-white transition-colors"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                call
              </span>
            </div>

            <h2 className="text-lg sm:text-xl font-bold text-white mb-1 tracking-tight">
              Phone
            </h2>
            <p className="text-xs sm:text-sm text-[#c0c6d6] truncate max-w-full font-medium">
              Recent: Mom
            </p>
          </button>
        </div>
      </div>
    </div>
  );
};
