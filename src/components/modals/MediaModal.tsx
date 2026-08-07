import React, { useState } from 'react';
import { MediaTrack } from '../../types';

interface MediaModalProps {
  currentTrack: MediaTrack;
  playlist: MediaTrack[];
  isPlaying: boolean;
  onTogglePlay: () => void;
  onSelectTrack: (track: MediaTrack) => void;
  onClose: () => void;
}

export const MediaModal: React.FC<MediaModalProps> = ({
  currentTrack,
  playlist,
  isPlaying,
  onTogglePlay,
  onSelectTrack,
  onClose,
}) => {
  const [progressSec, setProgressSec] = useState(64);
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remSecs = Math.floor(secs % 60);
    return `${mins}:${remSecs < 10 ? '0' : ''}${remSecs}`;
  };

  const handleNext = () => {
    const idx = playlist.findIndex((t) => t.id === currentTrack.id);
    const nextIdx = (idx + 1) % playlist.length;
    onSelectTrack(playlist[nextIdx]);
  };

  const handlePrev = () => {
    const idx = playlist.findIndex((t) => t.id === currentTrack.id);
    const prevIdx = (idx - 1 + playlist.length) % playlist.length;
    onSelectTrack(playlist[prevIdx]);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
      <div className="glass-panel w-full max-w-3xl rounded-3xl border border-white/10 shadow-[0_16px_48px_rgba(0,0,0,0.6)] overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-6 bg-[#1d2022]/90 border-b border-white/10">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[#a9c7ff] text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>
              music_note
            </span>
            <div>
              <h2 className="text-2xl font-bold text-white tracking-tight">
                ConnectOS Media Player
              </h2>
              <p className="text-xs text-[#c0c6d6] font-mono">
                Lossless Audio Stream • Bose Cockpit Speakers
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
        <div className="p-6 overflow-y-auto flex flex-col md:flex-row gap-8 items-center">
          {/* Cover Art & Player Main */}
          <div className="flex flex-col items-center text-center w-full md:w-1/2">
            <div className="relative group w-52 h-52 sm:w-64 sm:h-64 rounded-2xl overflow-hidden shadow-2xl border border-white/10 mb-4">
              <img
                src={currentTrack.coverUrl}
                alt={currentTrack.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60"></div>
              <span className="absolute top-3 left-3 bg-black/60 backdrop-blur px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold text-[#a9c7ff] uppercase border border-white/10">
                {currentTrack.genre}
              </span>
            </div>

            <h3 className="text-xl font-bold text-white tracking-tight truncate max-w-xs">
              {currentTrack.title}
            </h3>
            <p className="text-sm font-medium text-[#a9c7ff] mt-0.5">
              {currentTrack.artist} • {currentTrack.album}
            </p>

            {/* Scrubber Bar */}
            <div className="w-full mt-5">
              <input
                type="range"
                min={0}
                max={currentTrack.durationSec}
                value={progressSec}
                onChange={(e) => setProgressSec(Number(e.target.value))}
                className="w-full h-1.5 bg-[#323537] rounded-lg appearance-none cursor-pointer accent-[#3d90ff]"
              />
              <div className="flex items-center justify-between text-xs font-mono text-[#8b91a0] mt-1.5">
                <span>{formatTime(progressSec)}</span>
                <span>{formatTime(currentTrack.durationSec)}</span>
              </div>
            </div>

            {/* Playback Controls */}
            <div className="flex items-center justify-center gap-4 mt-6">
              <button
                onClick={handlePrev}
                className="w-11 h-11 rounded-full bg-[#272a2c] hover:bg-[#323537] text-white flex items-center justify-center transition-all cursor-pointer active:scale-90"
              >
                <span className="material-symbols-outlined text-[24px]">
                  skip_previous
                </span>
              </button>

              <button
                onClick={onTogglePlay}
                className="w-16 h-16 rounded-full bg-[#3d90ff] text-[#002957] hover:scale-105 active:scale-95 flex items-center justify-center transition-all cursor-pointer shadow-lg shadow-[#3d90ff]/30 font-bold"
              >
                <span className="material-symbols-outlined text-[36px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  {isPlaying ? 'pause' : 'play_arrow'}
                </span>
              </button>

              <button
                onClick={handleNext}
                className="w-11 h-11 rounded-full bg-[#272a2c] hover:bg-[#323537] text-white flex items-center justify-center transition-all cursor-pointer active:scale-90"
              >
                <span className="material-symbols-outlined text-[24px]">
                  skip_next
                </span>
              </button>
            </div>

            {/* Volume Control */}
            <div className="flex items-center gap-3 w-full max-w-xs mt-6 bg-[#101415] px-4 py-2 rounded-xl border border-white/5">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="text-[#a9c7ff] cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">
                  {isMuted || volume === 0 ? 'volume_off' : 'volume_up'}
                </span>
              </button>
              <input
                type="range"
                min={0}
                max={100}
                value={isMuted ? 0 : volume}
                onChange={(e) => {
                  setVolume(Number(e.target.value));
                  setIsMuted(false);
                }}
                className="w-full h-1 bg-[#323537] rounded-lg appearance-none cursor-pointer accent-[#3d90ff]"
              />
              <span className="font-mono text-xs text-[#8b91a0] w-8 text-right">
                {isMuted ? '0%' : `${volume}%`}
              </span>
            </div>
          </div>

          {/* Playlist Selector */}
          <div className="w-full md:w-1/2 flex flex-col gap-3 border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-8">
            <span className="text-xs font-mono uppercase text-[#8b91a0] font-semibold">
              Cockpit Queue & Playlist
            </span>

            <div className="flex flex-col gap-2 max-h-[300px] overflow-y-auto pr-1">
              {playlist.map((track) => {
                const isSelected = track.id === currentTrack.id;
                return (
                  <div
                    key={track.id}
                    onClick={() => onSelectTrack(track)}
                    className={`p-3 rounded-xl border flex items-center gap-3 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#3d90ff]/20 border-[#3d90ff]/50 text-white shadow'
                        : 'bg-[#1d2022] border-white/5 text-[#c0c6d6] hover:bg-[#272a2c]'
                    }`}
                  >
                    <img
                      src={track.coverUrl}
                      alt={track.title}
                      className="w-10 h-10 rounded-lg object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold truncate">{track.title}</p>
                      <p className="text-xs text-[#8b91a0] truncate">{track.artist}</p>
                    </div>
                    <span className="font-mono text-xs text-[#8b91a0]">
                      {formatTime(track.durationSec)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-[#1d2022] border-t border-white/10 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl font-semibold text-xs text-white bg-[#3d90ff] hover:bg-[#2575e6] text-[#002957] transition-all cursor-pointer font-bold"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
