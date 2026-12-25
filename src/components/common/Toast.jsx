import React from 'react';
import { CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';

export default function Toast() {
  const { toast } = useApp();
  if (!toast) return null;

  const styles =
    toast.type === 'error'
      ? 'bg-[#FEE2E2] border-[#FCA5A5] text-[#991B1B]'
      : toast.type === 'warning'
      ? 'bg-[#FEF3C7] border-[#FCD34D] text-[#92400E]'
      : 'bg-[#DCFCE7] border-[#86EFAC] text-[#166534]';

  const Icon =
    toast.type === 'error'
      ? XCircle
      : toast.type === 'warning'
      ? AlertTriangle
      : CheckCircle2;

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] pointer-events-none px-4 w-full max-w-sm">
      <div
        key={toast.id}
        className={`animate-pop flex items-center gap-2.5 px-4 py-3 rounded-2xl border-2 border-b-4 shadow-lg font-extrabold text-sm ${styles}`}
      >
        <Icon className="w-5 h-5 shrink-0" />
        <span>{toast.message}</span>
      </div>
    </div>
  );
}
