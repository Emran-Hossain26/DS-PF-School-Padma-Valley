import React from 'react';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import { useSchoolStore } from '../../store/useSchoolStore';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useSchoolStore();

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const Icon =
          toast.type === 'error'
            ? AlertCircle
            : toast.type === 'info'
            ? Info
            : CheckCircle2;

        const accent =
          toast.type === 'error'
            ? 'text-red-400'
            : toast.type === 'info'
            ? 'text-[#F59E0B]'
            : 'text-[#10B981]';

        return (
          <div
            key={toast.id}
            className="pointer-events-auto animate-modal-rise flex items-center gap-3 bg-[#0F2A4A] text-white px-4 py-3 rounded-lg shadow-lg border border-white/10"
            role="status"
          >
            <Icon className={`w-4 h-4 shrink-0 ${accent}`} aria-hidden="true" />
            <p className="text-sm font-medium flex-1 leading-snug">{toast.message}</p>
            <button
              onClick={() => dismissToast(toast.id)}
              className="text-white/60 hover:text-white transition-colors p-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
