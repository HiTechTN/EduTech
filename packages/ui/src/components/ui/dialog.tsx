'use client';

import * as React from 'react';
import { cn } from '@donbosco/utils';

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

const Dialog = React.forwardRef<HTMLDivElement, DialogProps>(
  ({ open, onClose, title, description, children, className }, ref) => {
    React.useEffect(() => {
      if (open) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
      return () => { document.body.style.overflow = ''; };
    }, [open]);

    if (!open) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
        <div
          ref={ref}
          role="dialog"
          className={cn(
            'relative z-50 w-full max-w-lg rounded-xl border bg-background p-6 shadow-lg',
            'animate-in fade-in-0 zoom-in-95',
            className,
          )}
        >
          {title && (
            <div className="mb-4">
              <h2 className="text-lg font-semibold">{title}</h2>
              {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
            </div>
          )}
          {children}
        </div>
      </div>
    );
  },
);
Dialog.displayName = 'Dialog';

export { Dialog };
