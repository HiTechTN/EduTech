'use client';

import * as React from 'react';
import { cn } from '@donbosco/utils';

interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info' | 'warning';
  open: boolean;
  onClose: () => void;
  duration?: number;
}

const typeStyles = {
  success: 'border-green-500 bg-green-500/10 text-green-700 dark:text-green-300',
  error: 'border-destructive bg-destructive/10 text-destructive',
  info: 'border-primary bg-primary/10 text-primary',
  warning: 'border-yellow-500 bg-yellow-500/10 text-yellow-700 dark:text-yellow-300',
};

const typeIcons = {
  success: '✓',
  error: '✕',
  info: 'ℹ',
  warning: '⚠',
};

const Toast = React.forwardRef<HTMLDivElement, ToastProps>(
  ({ message, type = 'info', open, onClose, duration = 4000 }, ref) => {
    React.useEffect(() => {
      if (open && duration > 0) {
        const timer = setTimeout(onClose, duration);
        return () => clearTimeout(timer);
      }
    }, [open, duration, onClose]);

    if (!open) return null;

    return (
      <div
        ref={ref}
        className={cn(
          'fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-lg border px-4 py-3 shadow-lg',
          'animate-in slide-in-from-right-5',
          typeStyles[type],
        )}
      >
        <span className="text-sm font-bold">{typeIcons[type]}</span>
        <span className="text-sm">{message}</span>
        <button onClick={onClose} className="ml-2 text-sm hover:opacity-70">
          ✕
        </button>
      </div>
    );
  },
);
Toast.displayName = 'Toast';

export { Toast };
