import React from 'react';
import { 
  X, 
  Bell, 
  Sparkles, 
  Wallet, 
  TrendingUp, 
  MessageSquare, 
  Check, 
  ShieldCheck,
  Award
} from 'lucide-react';
import { CreatorNotification } from '../../types/creatorHub';

interface NotificationsPopoverProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: CreatorNotification[];
  onMarkAllAsRead: () => void;
}

export const NotificationsPopover: React.FC<NotificationsPopoverProps> = ({
  isOpen,
  onClose,
  notifications,
  onMarkAllAsRead
}) => {
  if (!isOpen) return null;

  const getIcon = (type: string) => {
    switch (type) {
      case 'earning': return Wallet;
      case 'milestone': return Award;
      case 'comment': return MessageSquare;
      default: return Sparkles;
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="bg-[#0b1424] border border-blue-900/50 w-full max-w-md rounded-3xl shadow-2xl overflow-hidden flex flex-col text-slate-200">
        
        {/* Header */}
        <div className="bg-[#08101e] px-5 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-amber-400" />
            <h3 className="text-sm font-bold text-white font-display">Creator Notifications</h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onMarkAllAsRead}
              className="text-[11px] font-semibold text-blue-400 hover:text-blue-300 cursor-pointer"
            >
              Mark all read
            </button>
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Notifications list */}
        <div className="p-4 space-y-2.5 max-h-96 overflow-y-auto divide-y divide-slate-800/60">
          {notifications.map((n) => {
            const Icon = getIcon(n.type);
            return (
              <div
                key={n.id}
                className={`pt-2.5 first:pt-0 flex items-start gap-3 p-2.5 rounded-xl transition-colors ${
                  !n.isRead ? 'bg-blue-950/30 border border-blue-900/40' : 'hover:bg-slate-900/40'
                }`}
              >
                <div className={`p-2 rounded-xl shrink-0 ${
                  n.type === 'earning' ? 'bg-amber-500/20 text-amber-400' :
                  n.type === 'milestone' ? 'bg-purple-500/20 text-purple-400' :
                  'bg-blue-500/20 text-blue-400'
                }`}>
                  <Icon className="w-4 h-4" />
                </div>

                <div className="flex-1 space-y-0.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-white line-clamp-1">{n.title}</span>
                    <span className="text-[10px] text-slate-500 shrink-0 ml-2">{n.timeAgo}</span>
                  </div>
                  <p className="text-[11px] text-slate-300 leading-snug">
                    {n.message}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="bg-[#08101e] px-4 py-3 border-t border-slate-800 text-center">
          <span className="text-[11px] text-slate-400">
            Real-time telemetry and editorial review webhooks active
          </span>
        </div>

      </div>
    </div>
  );
};
