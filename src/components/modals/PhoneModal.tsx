import React, { useState, useEffect } from 'react';
import { Contact, ActiveCallState } from '../../types';

interface PhoneModalProps {
  contacts: Contact[];
  onClose: () => void;
}

export const PhoneModal: React.FC<PhoneModalProps> = ({ contacts, onClose }) => {
  const [dialedNumber, setDialedNumber] = useState('');
  const [activeTab, setActiveTab] = useState<'recents' | 'keypad'>('recents');
  const [activeCall, setActiveCall] = useState<ActiveCallState | null>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (activeCall && activeCall.status === 'connected') {
      interval = setInterval(() => {
        setActiveCall((prev) =>
          prev ? { ...prev, durationSeconds: prev.durationSeconds + 1 } : null
        );
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [activeCall]);

  const handleStartCall = (name: string, phone: string) => {
    setActiveCall({
      contactName: name,
      phoneNumber: phone,
      durationSeconds: 0,
      isMuted: false,
      isSpeaker: true,
      status: 'connected',
    });
  };

  const handleEndCall = () => {
    if (activeCall) {
      setActiveCall({ ...activeCall, status: 'ended' });
      setTimeout(() => setActiveCall(null), 1000);
    }
  };

  const formatSeconds = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleKeyClick = (val: string) => {
    if (dialedNumber.length < 15) {
      setDialedNumber((prev) => prev + val);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
      <div className="glass-panel w-full max-w-xl rounded-3xl border border-white/10 shadow-[0_16px_48px_rgba(0,0,0,0.6)] overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-6 bg-[#1d2022]/90 border-b border-white/10">
          <div className="flex items-center gap-3">
            <span
              className="material-symbols-outlined text-[#a9c7ff] text-[28px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              call
            </span>
            <div>
              <h2 className="text-2xl font-bold text-white tracking-tight">
                Phone & Contacts
              </h2>
              <p className="text-xs text-[#c0c6d6] font-mono">
                Hands-Free Cockpit Audio Link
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
        {activeCall ? (
          /* Active Call Overlay */
          <div className="p-8 flex flex-col items-center text-center bg-gradient-to-b from-[#101415] to-[#1d2022]">
            <div className="w-24 h-24 rounded-full bg-[#3e495d] text-[#a9c7ff] flex items-center justify-center mb-4 border-2 border-[#3d90ff] shadow-xl animate-pulse">
              <span className="material-symbols-outlined text-[48px]">person</span>
            </div>

            <h3 className="text-2xl font-bold text-white mb-1">
              {activeCall.contactName}
            </h3>
            <p className="font-mono text-sm text-[#a9c7ff] mb-2">
              {activeCall.phoneNumber}
            </p>

            <span className="text-xs font-mono uppercase bg-[#272a2c] text-[#4edea3] px-3 py-1 rounded-full border border-[#4edea3]/30 mb-8 font-semibold">
              {activeCall.status === 'connected'
                ? `Call Active • ${formatSeconds(activeCall.durationSeconds)}`
                : 'Call Ended'}
            </span>

            {/* In-Call Actions */}
            <div className="flex items-center gap-6 mb-4">
              <button
                onClick={() =>
                  setActiveCall((prev) =>
                    prev ? { ...prev, isMuted: !prev.isMuted } : null
                  )
                }
                className={`w-14 h-14 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                  activeCall.isMuted
                    ? 'bg-[#ffb4ab] text-[#690005]'
                    : 'bg-[#272a2c] text-white hover:bg-[#323537]'
                }`}
              >
                <span className="material-symbols-outlined text-[26px]">
                  {activeCall.isMuted ? 'mic_off' : 'mic'}
                </span>
              </button>

              {/* End Call Button */}
              <button
                onClick={handleEndCall}
                className="w-18 h-18 rounded-full bg-[#ffb4ab] text-[#690005] hover:bg-[#ff9b8f] flex items-center justify-center transition-all cursor-pointer shadow-lg scale-105 active:scale-95"
              >
                <span className="material-symbols-outlined text-[36px]">
                  call_end
                </span>
              </button>

              <button
                onClick={() =>
                  setActiveCall((prev) =>
                    prev ? { ...prev, isSpeaker: !prev.isSpeaker } : null
                  )
                }
                className={`w-14 h-14 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                  activeCall.isSpeaker
                    ? 'bg-[#3d90ff] text-[#002957]'
                    : 'bg-[#272a2c] text-white hover:bg-[#323537]'
                }`}
              >
                <span className="material-symbols-outlined text-[26px]">
                  volume_up
                </span>
              </button>
            </div>
          </div>
        ) : (
          /* Recents & Keypad View */
          <div className="p-6 flex flex-col gap-5">
            {/* View Tabs */}
            <div className="flex items-center bg-[#101415] p-1 rounded-xl border border-white/10">
              <button
                onClick={() => setActiveTab('recents')}
                className={`flex-1 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === 'recents'
                    ? 'bg-[#3d90ff] text-[#002957] shadow'
                    : 'text-[#8b91a0] hover:text-white'
                }`}
              >
                Recent Calls
              </button>
              <button
                onClick={() => setActiveTab('keypad')}
                className={`flex-1 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === 'keypad'
                    ? 'bg-[#3d90ff] text-[#002957] shadow'
                    : 'text-[#8b91a0] hover:text-white'
                }`}
              >
                Touch Keypad
              </button>
            </div>

            {activeTab === 'recents' ? (
              /* Recent Contacts List */
              <div className="flex flex-col gap-2 max-h-[320px] overflow-y-auto pr-1">
                {contacts.map((contact) => (
                  <div
                    key={contact.id}
                    className="p-3.5 rounded-xl bg-[#1d2022] hover:bg-[#272a2c] border border-white/5 flex items-center justify-between transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#323537] flex items-center justify-center text-[#a9c7ff] font-bold">
                        {contact.name[0]}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white">
                          {contact.name}
                        </h4>
                        <p className="text-xs text-[#8b91a0] font-mono">
                          {contact.phone} • {contact.relation}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleStartCall(contact.name, contact.phone)}
                      className="w-10 h-10 rounded-full bg-[#3d90ff]/20 hover:bg-[#3d90ff] text-[#a9c7ff] hover:text-[#002957] flex items-center justify-center transition-all cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        call
                      </span>
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              /* Keypad View */
              <div className="flex flex-col items-center gap-4">
                {/* Dial Display */}
                <div className="w-full bg-[#101415] p-3 rounded-xl border border-white/10 flex items-center justify-between px-4">
                  <span className="font-mono text-xl text-white tracking-widest font-bold min-h-[28px]">
                    {dialedNumber || 'Enter Number...'}
                  </span>
                  {dialedNumber && (
                    <button
                      onClick={() => setDialedNumber((prev) => prev.slice(0, -1))}
                      className="text-[#8b91a0] hover:text-white cursor-pointer"
                    >
                      <span className="material-symbols-outlined">backspace</span>
                    </button>
                  )}
                </div>

                {/* Keypad Grid */}
                <div className="grid grid-cols-3 gap-3 w-full max-w-xs">
                  {['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].map(
                    (key) => (
                      <button
                        key={key}
                        onClick={() => handleKeyClick(key)}
                        className="h-14 rounded-2xl bg-[#1d2022] hover:bg-[#272a2c] text-white text-xl font-mono font-bold border border-white/5 active:scale-95 transition-all cursor-pointer flex items-center justify-center"
                      >
                        {key}
                      </button>
                    )
                  )}
                </div>

                {/* Call Action Button */}
                <button
                  disabled={!dialedNumber}
                  onClick={() => handleStartCall('Custom Call', dialedNumber)}
                  className="w-16 h-16 rounded-full bg-[#4edea3] text-[#003824] hover:scale-105 active:scale-95 flex items-center justify-center transition-all cursor-pointer shadow-lg disabled:opacity-40"
                >
                  <span className="material-symbols-outlined text-[32px]">
                    call
                  </span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
