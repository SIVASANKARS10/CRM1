import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react';
import { useApp, type Toast } from '../../contexts/AppContext';
import { cn } from '../../lib/utils';

const icons = {
  success: CheckCircle,
  error: XCircle,
  warning: AlertTriangle,
  info: Info,
};

const colors = {
  success: 'border-green-500/30 bg-green-500/10',
  error: 'border-red-500/30 bg-red-500/10',
  warning: 'border-amber-500/30 bg-amber-500/10',
  info: 'border-blue-500/30 bg-blue-500/10',
};

const iconColors = {
  success: 'text-green-400',
  error: 'text-red-400',
  warning: 'text-amber-400',
  info: 'text-blue-400',
};

function ToastItem({ toast }: { toast: Toast }) {
  const { removeToast } = useApp();
  const Icon = icons[toast.type];

  return (
    <div className={cn('flex items-start gap-3 p-4 rounded-[12px] border shadow-elevated backdrop-blur-sm animate-slide-up', colors[toast.type])}>
      <Icon size={18} className={cn('mt-0.5 flex-shrink-0', iconColors[toast.type])} />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-slate-100">{toast.title}</p>
        {toast.message && <p className="text-xs text-slate-400 mt-0.5">{toast.message}</p>}
      </div>
      <button onClick={() => removeToast(toast.id)} className="text-slate-500 hover:text-slate-300 transition-colors flex-shrink-0">
        <X size={14} />
      </button>
    </div>
  );
}

export function ToastContainer() {
  const { toasts } = useApp();
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 w-80">
      {toasts.map(toast => <ToastItem key={toast.id} toast={toast} />)}
    </div>
  );
}
