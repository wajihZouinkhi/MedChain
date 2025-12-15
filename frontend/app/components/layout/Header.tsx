'use client';

import { Activity } from 'lucide-react';
import { ThemeToggle } from '@/app/components/ui/theme-toggle';

export function Header() {
  return (
    <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo and Branding */}
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-primary to-secondary p-2 rounded-lg shadow-md">
            <Activity className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
            HealthLedger
          </h1>
        </div>

        {/* Connection Status and Theme Toggle */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <span className="hidden sm:inline">Connected to Ethereum</span>
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
          </div>
          
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
