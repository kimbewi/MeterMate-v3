'use client';

import { useState } from 'react';
import { login } from './actions';

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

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
    <main className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="max-w-sm w-full bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">MeterMate</h1>
          <p className="text-sm text-gray-500 mt-2">Administrator Access</p>
        </div>

        <form action={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
              Email Address
            </label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              required 
              className="block w-full rounded-xl border-gray-200 bg-gray-50 p-3.5 text-gray-900 focus:border-black focus:ring-black focus:bg-white transition-colors outline-none border" 
              placeholder="admin@example.com" 
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1.5">
              Password
            </label>
            <input 
              type="password" 
              id="password" 
              name="password" 
              required 
              className="block w-full rounded-xl border-gray-200 bg-gray-50 p-3.5 text-gray-900 focus:border-black focus:ring-black focus:bg-white transition-colors outline-none border" 
              placeholder="••••••••" 
            />
          </div>

          {error && (
            <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
              {error}
            </div>
          )}

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-black text-white p-4 rounded-xl font-medium hover:bg-gray-800 transition-colors mt-2 disabled:bg-gray-400"
          >
            {isLoading ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>
      </div>
    </main>
  );
}