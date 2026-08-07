import React, { useState } from 'react';

export const SettingsView: React.FC = () => {
  const [speedUnit, setSpeedUnit] = useState<'kmh' | 'mph'>('mph');
  const [autoLaunch, setAutoLaunch] = useState<boolean>(true);
  const [glassBlur, setGlassBlur] = useState<'high' | 'medium' | 'low'>('high');
  const [notificationsFilter, setNotificationsFilter] = useState<'all' | 'priority'>('priority');
  const [audioRoute, setAudioRoute] = useState<string>('Car Speakers (Bose AptX HD)');
  const [nightModeForce, setNightModeForce] = useState<boolean>(true);

  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);

  const handleSave = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-6 animate-fadeIn pb-12">
      {/* Settings Header */}
      <div className="glass-panel p-5 rounded-2xl border border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-[#a9c7ff] text-[28px]">
            settings
          </span>
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              ConnectOS Settings
            </h2>
            <p className="text-sm text-[#c0c6d6]">
              Customize cockpit display, units, audio routing, and auto-triggers.
            </p>
          </div>
        </div>

        <button
          onClick={handleSave}
          className="bg-[#3d90ff] hover:bg-[#2575e6] text-[#002957] font-bold px-5 py-2.5 rounded-full text-xs uppercase tracking-wider transition-all cursor-pointer shadow-lg active:scale-95"
        >
          {savedSuccess ? 'Saved ✓' : 'Save Config'}
        </button>
      </div>

      {/* Settings Sections */}
      <div className="flex flex-col gap-4">
        {/* Unit & Speedometer */}
        <div className="glass-panel p-5 rounded-2xl border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-[#a9c7ff] text-[20px]">
                speed
              </span>
              Speed & Telemetry Units
            </h3>
            <p className="text-xs text-[#c0c6d6] mt-1">
              Choose metric or imperial display for route planning and dashboard speedometer.
            </p>
          </div>

          <div className="flex items-center bg-[#101415] p-1 rounded-xl border border-white/10 shrink-0">
            <button
              onClick={() => setSpeedUnit('mph')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                speedUnit === 'mph'
                  ? 'bg-[#3d90ff] text-[#002957] shadow'
                  : 'text-[#8b91a0] hover:text-white'
              }`}
            >
              MPH / Miles
            </button>
            <button
              onClick={() => setSpeedUnit('kmh')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                speedUnit === 'kmh'
                  ? 'bg-[#3d90ff] text-[#002957] shadow'
                  : 'text-[#8b91a0] hover:text-white'
              }`}
            >
              KM/H / Km
            </button>
          </div>
        </div>

        {/* Auto Launch on Bluetooth */}
        <div className="glass-panel p-5 rounded-2xl border border-white/10 flex items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-[#4edea3] text-[20px]">
                bluetooth_drive
              </span>
              Auto-Launch Car Mode
            </h3>
            <p className="text-xs text-[#c0c6d6] mt-1">
              Automatically bring up ConnectOS dashboard when phone pairs with car Bluetooth.
            </p>
          </div>

          <button
            onClick={() => setAutoLaunch(!autoLaunch)}
            className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 cursor-pointer shrink-0 ${
              autoLaunch ? 'bg-[#3d90ff]' : 'bg-[#323537]'
            }`}
          >
            <div
              className={`w-4 h-4 rounded-full bg-white transition-transform duration-200 ${
                autoLaunch ? 'translate-x-6 bg-[#002957]' : 'translate-x-0'
              }`}
            ></div>
          </button>
        </div>

        {/* Audio Output Router */}
        <div className="glass-panel p-5 rounded-2xl border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-[#a9c7ff] text-[20px]">
                speaker_group
              </span>
              Default Audio Output Route
            </h3>
            <p className="text-xs text-[#c0c6d6] mt-1">
              Select output device for media playback and turn-by-turn spoken guidance.
            </p>
          </div>

          <select
            value={audioRoute}
            onChange={(e) => setAudioRoute(e.target.value)}
            className="bg-[#101415] text-[#e0e3e5] border border-white/10 text-xs font-semibold rounded-xl px-4 py-2 focus:outline-none focus:border-[#3d90ff] cursor-pointer"
          >
            <option>Car Speakers (Bose AptX HD)</option>
            <option>ConnectWatch Speaker</option>
            <option>Phone Speaker</option>
            <option>Bluetooth Headset</option>
          </select>
        </div>

        {/* Notifications Filter */}
        <div className="glass-panel p-5 rounded-2xl border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-[#ffb4ab] text-[20px]">
                do_not_disturb_on
              </span>
              Driving Alerts Filter
            </h3>
            <p className="text-xs text-[#c0c6d6] mt-1">
              Filter incoming notifications to reduce cockpit distraction while vehicle is moving.
            </p>
          </div>

          <div className="flex items-center bg-[#101415] p-1 rounded-xl border border-white/10 shrink-0">
            <button
              onClick={() => setNotificationsFilter('priority')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                notificationsFilter === 'priority'
                  ? 'bg-[#3d90ff] text-[#002957] shadow'
                  : 'text-[#8b91a0] hover:text-white'
              }`}
            >
              Priority & Calls Only
            </button>
            <button
              onClick={() => setNotificationsFilter('all')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                notificationsFilter === 'all'
                  ? 'bg-[#3d90ff] text-[#002957] shadow'
                  : 'text-[#8b91a0] hover:text-white'
              }`}
            >
              All Alerts
            </button>
          </div>
        </div>

        {/* Glassmorphism Blur Intensity */}
        <div className="glass-panel p-5 rounded-2xl border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-[#4edea3] text-[20px]">
                blur_on
              </span>
              Glassmorphism & Backdrop Blur
            </h3>
            <p className="text-xs text-[#c0c6d6] mt-1">
              Adjust backdrop blur intensity for card panels.
            </p>
          </div>

          <div className="flex items-center bg-[#101415] p-1 rounded-xl border border-white/10 shrink-0">
            {(['high', 'medium', 'low'] as const).map((level) => (
              <button
                key={level}
                onClick={() => setGlassBlur(level)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-all cursor-pointer ${
                  glassBlur === level
                    ? 'bg-[#3d90ff] text-[#002957] shadow'
                    : 'text-[#8b91a0] hover:text-white'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        {/* Always Dark / Night Mode */}
        <div className="glass-panel p-5 rounded-2xl border border-white/10 flex items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-[#a9c7ff] text-[20px]">
                dark_mode
              </span>
              Always-Dark Cockpit Theme
            </h3>
            <p className="text-xs text-[#c0c6d6] mt-1">
              Force high-contrast eye-safe dark theme even during daylight hours.
            </p>
          </div>

          <button
            onClick={() => setNightModeForce(!nightModeForce)}
            className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 cursor-pointer shrink-0 ${
              nightModeForce ? 'bg-[#3d90ff]' : 'bg-[#323537]'
            }`}
          >
            <div
              className={`w-4 h-4 rounded-full bg-white transition-transform duration-200 ${
                nightModeForce ? 'translate-x-6 bg-[#002957]' : 'translate-x-0'
              }`}
            ></div>
          </button>
        </div>
      </div>
    </div>
  );
};
