'use client';

import * as React from 'react';
import { cn } from '@donbosco/utils';

interface TabsProps {
  tabs: { id: string; label: string; badge?: number }[];
  activeTab?: string;
  onTabChange: (tabId: string) => void;
  className?: string;
}

const Tabs = React.forwardRef<HTMLDivElement, TabsProps>(
  ({ tabs, activeTab, onTabChange, className }, ref) => (
    <div ref={ref} className={cn('flex border-b', className)}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={cn(
            'relative flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-colors',
            activeTab === tab.id
              ? 'text-primary'
              : 'text-muted-foreground hover:text-foreground',
          )}
        >
          {tab.label}
          {tab.badge !== undefined && tab.badge > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary/10 px-1 text-[10px] font-bold text-primary">
              {tab.badge}
            </span>
          )}
          {activeTab === tab.id && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
          )}
        </button>
      ))}
    </div>
  ),
);
Tabs.displayName = 'Tabs';

export { Tabs };
