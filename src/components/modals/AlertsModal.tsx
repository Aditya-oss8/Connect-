import React, { useState } from 'react';
import { AlertItem } from '../../types';

interface AlertsModalProps {
  alerts: AlertItem[];
  onDismissAlert: (id: string) => void;
  onClearAll: () => void;
  onClose: () => void;
}

export const AlertsModal: React.FC<AlertsModalProps> = ({
  alerts,
  onDismissAlert,
  onClearAll,
  onClose,
}) => {
  const [selectedAlert, setSelectedAlert] = useState<AlertItem | null>(null);
  const [replyText, setReplyText] = useState('');
  const [replySent, setReplySent] = useState(false);

  const handleSendReply = () => {
    if (!replyText.trim()) return;
    setReplySent(true);
    setTimeout(() => {
      setReplySent(false);
      setReplyText('');
      if (selectedAlert) {
        onDismissAlert(selectedAlert.id);
        setSelectedAlert(null);
      }
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
      <div className="glass-panel w-full max-w-2xl rounded-3xl border border-white/10 shadow-[0_16px_48px_rgba(0,0,0,0.6)] overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-6 bg-[#1d2022]/90 border-b border-white/10">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[#a9c7ff] text-[28px]">
              notifications
            </span>
            <div>
              <h2 className="text-2xl font-bold text-white tracking-tight">
                Notifications & Driving Alerts
              </h2>
              <p className="text-xs text-[#c0c6d6] font-mono">
                ConnectOS Real-time Messaging & Telemetry Log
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
        <div className="p-6 overflow-y-auto flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase text-[#8b91a0] font-semibold">
              Inbox ({alerts.length})
            </span>

            {alerts.length > 0 && (
              <button
                onClick={onClearAll}
                className="text-xs text-[#ffb4ab] hover:underline font-mono cursor-pointer"
              >
                Dismiss All Alerts
              </button>
            )}
          </div>

          {alerts.length === 0 ? (
            <div className="p-12 text-center text-[#8b91a0] font-mono">
              <span className="material-symbols-outlined text-[48px] block mb-2 opacity-50">
                check_circle
              </span>
              No active alerts or notifications
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {alerts.map((alert) => (
                <div
                  key={alert.id}
                  className="p-4 rounded-2xl bg-[#1d2022] hover:bg-[#272a2c] border border-white/5 flex flex-col gap-2 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`material-symbols-outlined text-[24px] ${
                          alert.type === 'traffic'
                            ? 'text-[#4edea3]'
                            : alert.type === 'mail'
                            ? 'text-[#a9c7ff]'
                            : 'text-[#ffb4ab]'
                        }`}
                      >
                        {alert.icon}
                      </span>
                      <h4 className="text-sm font-bold text-white">
                        {alert.sender}
                      </h4>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-xs text-[#8b91a0] font-mono">
                        {alert.time}
                      </span>
                      <button
                        onClick={() => onDismissAlert(alert.id)}
                        className="text-[#8b91a0] hover:text-white cursor-pointer"
                        title="Dismiss alert"
                      >
                        <span className="material-symbols-outlined text-[18px]">
                          close
                        </span>
                      </button>
                    </div>
                  </div>

                  <p className="text-sm text-[#c0c6d6] leading-relaxed pl-8">
                    {alert.message}
                  </p>

                  {/* Quick Action Button */}
                  <div className="pl-8 pt-1 flex items-center gap-2">
                    {alert.type === 'mail' && (
                      <button
                        onClick={() => setSelectedAlert(alert)}
                        className="px-3 py-1 rounded-lg bg-[#3d90ff]/20 text-[#a9c7ff] hover:bg-[#3d90ff]/30 text-xs font-semibold cursor-pointer border border-[#3d90ff]/30"
                      >
                        Quick Reply
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Quick Reply Modal Box */}
          {selectedAlert && (
            <div className="mt-4 p-4 rounded-2xl bg-[#101415] border border-[#3d90ff]/40 flex flex-col gap-3">
              <span className="text-xs font-mono text-[#a9c7ff] font-semibold">
                Replying to {selectedAlert.sender}:
              </span>
              <input
                type="text"
                placeholder="Type quick message or choose preset..."
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                className="w-full bg-[#1d2022] text-white border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#3d90ff]"
              />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  {[
                    'On my way!',
                    'Driving now, will call later.',
                    'Running 10 mins late.',
                  ].map((preset) => (
                    <button
                      key={preset}
                      onClick={() => setReplyText(preset)}
                      className="px-2.5 py-1 rounded-lg bg-[#272a2c] hover:bg-[#323537] text-[11px] text-[#c0c6d6] cursor-pointer"
                    >
                      {preset}
                    </button>
                  ))}
                </div>

                <button
                  onClick={handleSendReply}
                  className="px-4 py-2 rounded-xl bg-[#3d90ff] text-[#002957] font-bold text-xs uppercase cursor-pointer"
                >
                  {replySent ? 'Sent ✓' : 'Send'}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#1d2022] border-t border-white/10 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl font-semibold text-xs text-[#c0c6d6] hover:text-white bg-[#272a2c] hover:bg-[#323537] transition-all cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
