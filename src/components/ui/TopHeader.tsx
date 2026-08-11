'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { LogOut } from 'lucide-react';
import { logout } from '@/app/login/actions';

export default function TopHeader() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  if (pathname === '/login') return null;

  return (
    <>
      <header className="w-full bg-gray-50 pt-4 pb-2">
        <div className="max-w-4xl mx-auto px-6 flex items-center justify-between">
          
          <Link 
            href="/dashboard" 
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <div className="relative w-8 h-8 shrink-0">
              <Image
                src="/metermate-logo.png"       
                alt="MeterMate Logo"
                width={32}
                height={32}
                priority            
                className="w-full h-full object-contain"
              />
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="flex items-center gap-1.5 text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 border border-red-200/60 px-3.5 py-1.5 rounded-full transition-all active:scale-95"
            title="Sign Out"
          >
            <span>Sign Out</span>
            <LogOut size={13} />
          </button>
        </div>
      </header>

      {/* Confirmation Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-xl border border-gray-100 animate-in zoom-in-95 duration-150">
            
            {/* Modal Header Icon */}
            <div className="w-10 h-10 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mb-4">
              <LogOut size={19} />
            </div>

            <h3 className="text-lg font-bold text-gray-900 mb-1">Sign Out?</h3>
            <p className="text-sm text-gray-500 mb-6 leading-relaxed">
              Are you sure you want to sign out of your admin account? You will need to log back in to manage meter readings.
            </p>

            {/* Modal Actions */}
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="flex-1 px-4 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>

              <form 
                action={logout} 
                onSubmit={() => setIsOpen(false)} 
                className="flex-1"
              >
                <button
                  type="submit"
                  className="w-full px-4 py-2.5 bg-red-600 text-white rounded-xl text-sm font-medium hover:bg-red-700 transition-colors"
                >
                  Sign Out
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}