import React, { useState } from 'react';
import { RouteInfo } from '../../types';

interface NavigationModalProps {
  route: RouteInfo;
  onClose: () => void;
  onUpdateRoute: (newDestination: string, eta: number, km: number) => void;
}

export const NavigationModal: React.FC<NavigationModalProps> = ({
  route,
  onClose,
  onUpdateRoute,
}) => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [isNavigating, setIsNavigating] = useState(false);

  const predefinedDestinations = [
    { name: 'Home', eta: 24, distance: 18.5, icon: 'home' },
    { name: 'Work Headquarters', eta: 32, distance: 26.2, icon: 'business' },
    { name: 'Supercharger Station', eta: 8, distance: 5.1, icon: 'ev_station' },
    { name: 'Airport Terminal 2', eta: 45, distance: 41.0, icon: 'flight' },
    { name: 'Blue Bottle Coffee', eta: 11, distance: 7.4, icon: 'local_cafe' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
      <div className="glass-panel w-full max-w-3xl rounded-3xl border border-[#3d90ff]/30 shadow-[0_16px_48px_rgba(0,0,0,0.6)] overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-6 bg-[#1d2022]/90 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-[#3d90ff] flex items-center justify-center text-[#002957] font-bold shadow-lg shadow-[#3d90ff]/30">
              <span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                navigation
              </span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white tracking-tight">
                GPS Navigation System
              </h2>
              <p className="text-xs text-[#a9c7ff] font-mono">
                ConnectOS Live Traffic & Route Engine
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

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex flex-col gap-6">
          {/* Quick Destination Switcher */}
          <div>
            <span className="text-xs font-mono uppercase text-[#8b91a0] block mb-2 font-semibold">
              Select Destination
            </span>
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {predefinedDestinations.map((dest) => (
                <button
                  key={dest.name}
                  onClick={() => onUpdateRoute(dest.name, dest.eta, dest.distance)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    route.destination === dest.name
                      ? 'bg-[#3d90ff] text-[#002957] shadow-lg scale-105'
                      : 'bg-[#1d2022] text-[#c0c6d6] hover:bg-[#272a2c] border border-white/5'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">
                    {dest.icon}
                  </span>
                  <span>{dest.name}</span>
                  <span className="opacity-75 font-mono">({dest.eta}m)</span>
                </button>
              ))}
            </div>
          </div>

          {/* Current Route Stats Card */}
          <div className="bg-[#101415] p-5 rounded-2xl border border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="text-left">
                <span className="text-[11px] font-mono uppercase text-[#8b91a0]">
                  Target Destination
                </span>
                <h3 className="text-xl font-bold text-white">
                  {route.destination}
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-6 font-mono">
              <div>
                <span className="text-[10px] uppercase text-[#8b91a0] block">
                  Est. Duration
                </span>
                <span className="text-xl font-bold text-[#4edea3]">
                  {route.etaMinutes} min
                </span>
              </div>

              <div>
                <span className="text-[10px] uppercase text-[#8b91a0] block">
                  Distance
                </span>
                <span className="text-xl font-bold text-[#a9c7ff]">
                  {route.distanceKm} km
                </span>
              </div>

              <div>
                <span className="text-[10px] uppercase text-[#8b91a0] block">
                  Traffic Delay
                </span>
                <span className="text-xl font-bold text-[#ffb4ab]">
                  +{route.trafficDelayMinutes} min
                </span>
              </div>
            </div>
          </div>

          {/* Turn-by-Turn Steps */}
          <div>
            <span className="text-xs font-mono uppercase text-[#8b91a0] block mb-3 font-semibold">
              Turn-By-Turn Route Guidance
            </span>

            <div className="flex flex-col gap-2">
              {route.routeSteps.map((step, idx) => (
                <div
                  key={idx}
                  onClick={() => setActiveStepIndex(idx)}
                  className={`p-3.5 rounded-xl border flex items-center gap-3.5 transition-all cursor-pointer ${
                    activeStepIndex === idx
                      ? 'bg-[#3d90ff]/20 border-[#3d90ff]/50 text-white shadow'
                      : 'bg-[#1d2022] border-white/5 text-[#c0c6d6] hover:bg-[#272a2c]'
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-bold font-mono text-xs ${
                      activeStepIndex === idx
                        ? 'bg-[#3d90ff] text-[#002957]'
                        : 'bg-[#272a2c] text-[#8b91a0]'
                    }`}
                  >
                    {idx + 1}
                  </div>
                  <span className="text-sm font-medium flex-1">{step}</span>
                  {activeStepIndex === idx && (
                    <span className="material-symbols-outlined text-[#3d90ff]">
                      turn_right
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-5 bg-[#1d2022] border-t border-white/10 flex items-center justify-between">
          <button
            onClick={() => setIsNavigating(!isNavigating)}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all cursor-pointer shadow-lg active:scale-95 ${
              isNavigating
                ? 'bg-[#ffb4ab] text-[#690005] hover:bg-[#ff9b8f]'
                : 'bg-[#3d90ff] text-[#002957] hover:bg-[#2575e6]'
            }`}
          >
            <span className="material-symbols-outlined text-[20px]">
              {isNavigating ? 'cancel' : 'near_me'}
            </span>
            <span>{isNavigating ? 'Stop Navigation' : 'Start Guidance'}</span>
          </button>

          <button
            onClick={onClose}
            className="px-5 py-3 rounded-xl font-semibold text-xs text-[#c0c6d6] hover:text-white bg-[#272a2c] hover:bg-[#323537] transition-all cursor-pointer"
          >
            Close Dashboard Window
          </button>
        </div>
      </div>
    </div>
  );
};
