'use client';

import { usePathname } from 'next/navigation';
import { LogOut } from 'lucide-react';
import { logout } from '@/app/login/actions';

export default function TopHeader() {
  const pathname = usePathname();
  
  if (pathname === '/login') return null;

  return (
    <header className="w-full bg-gray-50 pt-4 pb-2">
      <div className="max-w-md mx-auto px-6 flex justify-end">
        <form action={logout}>
          <button 
            type="submit" 
            className="flex items-center gap-2 text-xs font-medium text-gray-400 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-full transition-colors"
          >
            Sign Out
            <LogOut size={14} />
          </button>
        </form>
      </div>
    </header>
  );
}