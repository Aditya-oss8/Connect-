import React from 'react';
import { ServiceItem } from '../types';

interface ServicesViewProps {
  services: ServiceItem[];
  onToggleService: (id: string) => void;
}

export const ServicesView: React.FC<ServicesViewProps> = ({
  services,
  onToggleService,
}) => {
  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col gap-6 animate-fadeIn pb-10">
      {/* Title Header */}
      <div className="glass-panel p-5 rounded-2xl border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#4edea3] text-[28px]">
              share_reviews
            </span>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              ConnectOS Services & Middleware
            </h2>
          </div>
          <p className="text-sm text-[#c0c6d6] mt-1">
            Configure telemetry streams, real-time voice recognition, media buffers, and SOS daemons.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-[#272a2c] px-4 py-2 rounded-xl border border-white/5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#4edea3] animate-pulse"></span>
          <span className="font-mono text-xs font-semibold text-[#a9c7ff]">
            SYSTEM LATENCY: ~14ms
          </span>
        </div>
      </div>

      {/* Services List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {services.map((service) => {
          return (
            <div
              key={service.id}
              className={`glass-panel p-5 rounded-2xl border transition-all duration-300 flex flex-col justify-between ${
                service.active
                  ? 'border-[#4edea3]/30 bg-[#1d2022]/90 shadow-[0_4px_20px_rgba(0,0,0,0.3)]'
                  : 'border-white/5 bg-[#101415]/60 opacity-60'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center border ${
                        service.active
                          ? 'bg-[#00a572]/20 text-[#4edea3] border-[#00a572]/40'
                          : 'bg-[#272a2c] text-[#8b91a0] border-white/5'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[26px]">
                        {service.icon}
                      </span>
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-bold text-white">
                          {service.name}
                        </h3>
                        <span className="bg-[#272a2c] text-[#8b91a0] text-[10px] font-mono uppercase px-2 py-0.5 rounded border border-white/5">
                          {service.category}
                        </span>
                      </div>
                      <p className="text-xs text-[#a9c7ff] font-mono mt-0.5">
                        {service.statusText}
                      </p>
                    </div>
                  </div>

                  {/* Toggle Switch */}
                  <button
                    onClick={() => onToggleService(service.id)}
                    className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 cursor-pointer ${
                      service.active ? 'bg-[#3d90ff]' : 'bg-[#323537]'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full bg-white transition-transform duration-200 ${
                        service.active ? 'translate-x-6 bg-[#002957]' : 'translate-x-0'
                      }`}
                    ></div>
                  </button>
                </div>

                <p className="text-xs text-[#c0c6d6] leading-relaxed mb-4">
                  {service.description}
                </p>
              </div>

              {/* Service Footer details */}
              <div className="flex items-center justify-between text-[11px] font-mono text-[#8b91a0] pt-3 border-t border-white/5">
                <span>PING: {service.latencyMs}ms</span>
                <span className="flex items-center gap-1">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      service.active ? 'bg-[#4edea3]' : 'bg-[#8b91a0]'
                    }`}
                  ></span>
                  {service.active ? 'Daemon Running' : 'Disabled'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
