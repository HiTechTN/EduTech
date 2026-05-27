'use client';

import * as React from 'react';
import { cn } from '@donbosco/utils';

interface NavbarProps extends React.HTMLAttributes<HTMLElement> {
  title?: string;
  actions?: React.ReactNode;
  leftSlot?: React.ReactNode;
}

const Navbar = React.forwardRef<HTMLElement, NavbarProps>(
  ({ className, title, actions, leftSlot, ...props }, ref) => (
    <header
      ref={ref}
      className={cn(
        'flex h-14 items-center justify-between border-b bg-background px-4 lg:px-6',
        className,
      )}
      {...props}
    >
      <div className="flex items-center gap-3">
        {leftSlot}
        {title && <h1 className="text-lg font-semibold">{title}</h1>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </header>
  ),
);
Navbar.displayName = 'Navbar';

export { Navbar };
