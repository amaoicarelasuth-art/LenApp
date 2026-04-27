import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, ClipboardList, MessageSquare, Gamepad2, Settings } from 'lucide-react';
import { cn } from '../lib/utils';

export default function AppLayout({ children }: { children: React.ReactNode, onLogout?: () => void }) {
  const location = useLocation();

  const navItems = [
    { icon: <LayoutDashboard className="w-6 h-6" />, label: 'Dashboard', path: '/dashboard' },
    { icon: <ClipboardList className="w-6 h-6" />, label: 'Health', path: '/assessments' },
    { icon: <MessageSquare className="w-6 h-6" />, label: 'Support', path: '/chat' },
    { icon: <Gamepad2 className="w-6 h-6" />, label: 'Play', path: '/games' },
    { icon: <Settings className="w-6 h-6" />, label: 'Settings', path: '/settings' },
  ];

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-slate-50 dark:bg-slate-950 relative overflow-hidden transition-colors duration-300">
      <main className="flex-1 overflow-y-auto pb-24 p-4 text-slate-900 dark:text-slate-50">
        {children}
      </main>

      <nav className="absolute bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 px-6 py-3 flex justify-between items-center z-50 transition-colors duration-300">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "flex flex-col items-center gap-1 transition-colors",
              location.pathname === item.path ? "text-brand-600 dark:text-brand-400" : "text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300"
            )}
          >
            {item.icon}
            <span className="text-[10px] font-bold uppercase tracking-wider">{item.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
