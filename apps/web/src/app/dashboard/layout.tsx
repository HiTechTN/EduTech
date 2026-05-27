'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@donbosco/ui';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navigation = [
    { label: 'Dashboard', href: '/dashboard', icon: '📊' },
    { label: 'Fil d\'actualité', href: '/feed', icon: '📱' },
    { label: 'Messages', href: '/chat', icon: '💬' },
    { label: 'Classes', href: '/classes', icon: '🏫' },
    { label: 'Cours', href: '/courses', icon: '📚' },
    { label: 'Calendrier', href: '/calendar', icon: '📅' },
    { label: 'Profil', href: '/profile', icon: '👤' },
    { label: 'Paramètres', href: '/settings', icon: '⚙️' },
  ];

  return (
    <div className="flex h-screen">
      <aside className="hidden w-64 flex-col border-r bg-card lg:flex">
        <div className="flex h-14 items-center gap-2 border-b px-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
            DB
          </div>
          <span className="font-semibold">Don Bosco</span>
        </div>
        <nav className="flex-1 space-y-1 p-2">
          {navigation.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="border-t p-4">
          <Button variant="ghost" className="w-full justify-start text-muted-foreground" onClick={() => {}}>
            🚪 Déconnexion
          </Button>
        </div>
      </aside>

      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="flex h-14 items-center justify-between border-b bg-card px-6">
          <h1 className="text-lg font-semibold">
            {navigation.find((n) => pathname.startsWith(n.href))?.label ?? 'Don Bosco Connect'}
          </h1>
          <div className="flex items-center gap-3">
            <button className="relative rounded-full p-2 text-muted-foreground hover:bg-accent">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground">
                3
              </span>
            </button>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
              M
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}
