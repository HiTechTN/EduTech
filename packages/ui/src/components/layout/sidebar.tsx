'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@donbosco/utils';

interface SidebarItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  badge?: number;
  roles?: string[];
}

interface SidebarProps extends React.HTMLAttributes<HTMLElement> {
  items: SidebarItem[];
  userRole?: string;
  logo?: React.ReactNode;
  collapsed?: boolean;
  onToggle?: () => void;
}

const Sidebar = React.forwardRef<HTMLElement, SidebarProps>(
  ({ className, items, userRole, logo, collapsed, ...props }, ref) => {
    const pathname = usePathname();

    const visibleItems = items.filter(
      (item) => !item.roles || !userRole || item.roles.includes(userRole),
    );

    return (
      <aside
        ref={ref}
        className={cn(
          'flex h-full flex-col border-r bg-background transition-all',
          collapsed ? 'w-16' : 'w-64',
          className,
        )}
        {...props}
      >
        {logo && (
          <div className={cn('flex h-14 items-center border-b px-4', collapsed && 'justify-center px-2')}>
            {logo}
          </div>
        )}
        <nav className="flex-1 space-y-1 p-2">
          {visibleItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                  collapsed && 'justify-center px-2',
                )}
                title={collapsed ? item.label : undefined}
              >
                <span className="shrink-0">{item.icon}</span>
                {!collapsed && (
                  <>
                    <span className="flex-1 truncate">{item.label}</span>
                    {item.badge !== undefined && item.badge > 0 && (
                      <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
                        {item.badge > 99 ? '99+' : item.badge}
                      </span>
                    )}
                  </>
                )}
              </Link>
            );
          })}
        </nav>
      </aside>
    );
  },
);
Sidebar.displayName = 'Sidebar';

export { Sidebar };
export type { SidebarItem };
