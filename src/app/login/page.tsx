'use client';

import { useState } from 'react';
import Image from 'next/image';
import { login } from './actions';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Loader2 } from 'lucide-react';

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(formData: FormData) {
    setIsLoading(true);
    setError(null);
    
    const result = await login(formData);
    
    if (result?.error) {
      setError(result.error);
      setIsLoading(false);
    }
  }

  return (
    <main className="min-h-screen w-full flex bg-white">
      
      {/* LEFT SIDE */}
      <div className="hidden lg:flex lg:w-[55%] relative bg-black flex-col justify-end p-12">
        <Image 
          src="/left-bg.png" 
          alt="MeterMate Connectivity" 
          fill 
          priority
          className="object-cover z-0 opacity-90"
        />
        
        <div className="relative z-10 mt-auto">
          <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">
            MeterMate
          </h1>
          <p className="text-gray-300 text-sm font-medium">
            Automated submeter billing made simple.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-full lg:w-[45%] flex items-center justify-center p-6 sm:p-12">
        <div className="max-w-sm w-full">
          
          {/* Logo & Header */}
          <div className="mb-10">
            <div className="mb-6 relative w-32 h-10">
              <Image 
                src="/metermate-logo.png" 
                alt="MeterMate Logo" 
                fill 
                className="object-contain object-left"
                priority
              />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Welcome back</h2>
            <p className="text-sm text-gray-500 mt-2">Please enter your credentials to sign in.</p>
          </div>

          <form action={handleSubmit} className="space-y-5">
            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-xs font-mono font-medium text-gray-700 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Mail size={16} className="text-gray-400" />
                </div>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  required 
                  className="block w-full rounded-xl border border-gray-200 bg-gray-50/50 py-3 pl-10 pr-4 text-sm text-gray-900 focus:border-violet-600 focus:ring-violet-600 focus:bg-white transition-all outline-none" 
                  placeholder="admin@example.com" 
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-xs font-mono font-medium text-gray-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Lock size={16} className="text-gray-400" />
                </div>
                <input 
                  type={showPassword ? "text" : "password"} 
                  id="password" 
                  name="password" 
                  required 
                  className="block w-full rounded-xl border border-gray-200 bg-gray-50/50 py-3 pl-10 pr-10 text-sm text-gray-900 focus:border-violet-600 focus:ring-violet-600 focus:bg-white transition-all outline-none" 
                  placeholder="••••••••" 
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 hover:text-gray-600 transition-colors focus:outline-none"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="p-3 bg-red-50 text-red-600 text-xs rounded-xl border border-red-100 font-medium">
                {error}
              </div>
            )}

            {/* Submit Button */}
            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full flex items-center justify-between bg-[#5b21b6] text-white py-3.5 px-5 rounded-xl text-sm font-medium hover:bg-[#4c1d95] transition-colors mt-6 disabled:opacity-70 disabled:cursor-not-allowed group"
            >
              <span className="flex-1 text-center pl-4">
                {isLoading ? 'Signing In...' : 'Sign In'}
              </span>
              {isLoading ? (
                <Loader2 size={18} className="animate-spin shrink-0" />
              ) : (
                <ArrowRight size={18} className="shrink-0 opacity-90 group-hover:translate-x-1 transition-transform" />
              )}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}