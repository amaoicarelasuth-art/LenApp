import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { User } from '../types';
import { Mail, Lock, User as UserIcon } from 'lucide-react';
import AppIcon from '../components/AppIcon';
import { cn, generateIKD } from '../lib/utils';

export default function LoginPage({ onLogin }: { onLogin: (user: User) => void }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [appIcon, setAppIcon] = useState<'default' | 'circle' | 'square' | 'abstract'>('default');
  const navigate = useNavigate();

  useEffect(() => {
    const savedUser = localStorage.getItem('lenapp_user');
    if (savedUser) {
      const user: User = JSON.parse(savedUser);
      if (user.appIcon) setAppIcon(user.appIcon);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let newId = '123';
    let userName = 'John Doe';
    let userEmail = 'john@example.com';

    if (isSignUp) {
      newId = generateIKD();
      userName = name || 'New Participant';
      userEmail = email;
    } else {
      // Mock login for returning users
      userEmail = email;
    }

    const mockUser: User = {
      id: newId,
      name: userName,
      email: userEmail,
      role: 'participant',
      baselineCompleted: true,
      consented: true,
      appIcon: 'default',
    };
    
    // Auto-save generated ID to mock DB mapping to keep consistent across logins (simulated)
    const existingDb = JSON.parse(localStorage.getItem('lenapp_db') || '{}');
    if (isSignUp) existingDb[userEmail] = mockUser;
    localStorage.setItem('lenapp_db', JSON.stringify(existingDb));

    const finalUser = existingDb[userEmail] || mockUser; // Load if exists, else use mock

    onLogin(finalUser);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-white rounded-3xl p-8 shadow-xl shadow-slate-200 border border-slate-100"
      >
        <div className="flex justify-center mb-8">
          <AppIcon type={appIcon} className="w-16 h-16" iconClassName="w-8 h-8" />
        </div>

        <h2 className="text-2xl font-bold text-center text-slate-900 mb-2">
          {isSignUp ? 'Create Account' : 'Welcome Back'}
        </h2>
        <p className="text-slate-500 text-center mb-6">
          {isSignUp ? 'Join LENApp to access your health dashboard' : 'Sign in to access your health dashboard'}
        </p>

        {/* Tab Switcher */}
        <div className="flex p-1 bg-slate-100 rounded-xl mb-6">
          <button 
            type="button"
            onClick={() => setIsSignUp(false)}
            className={cn("flex-1 py-2 text-sm font-bold rounded-lg transition-all", !isSignUp ? "bg-white text-brand-600 shadow-sm" : "text-slate-500")}
          >
            Sign In
          </button>
          <button 
            type="button"
            onClick={() => setIsSignUp(true)}
            className={cn("flex-1 py-2 text-sm font-bold rounded-lg transition-all", isSignUp ? "bg-white text-brand-600 shadow-sm" : "text-slate-500")}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isSignUp && (
            <div className="space-y-1">
              <label className="text-sm font-semibold text-slate-700 ml-1">Full Name</label>
              <div className="relative">
                <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input 
                  type="text" 
                  required={isSignUp}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
                />
              </div>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-sm font-semibold text-slate-700 ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-semibold text-slate-700 ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full btn-primary py-4 text-lg mt-4"
          >
            {isSignUp ? 'Sign Up' : 'Sign In'}
          </button>

          {!isSignUp && (
            <>
              <div className="relative py-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200"></div>
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-2 text-slate-400 font-bold">Or Demo Access</span>
                </div>
              </div>

              <button 
                type="button"
                onClick={() => { setIsSignUp(false); handleSubmit({ preventDefault: () => {} } as React.FormEvent) }}
                className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold text-lg hover:bg-slate-800 transition-colors"
              >
                Fast Demo Login
              </button>
            </>
          )}
        </form>

        <div className="mt-8 text-center">
          <p className="text-sm text-slate-500">
            Having trouble? <span className="text-brand-600 font-bold cursor-pointer">Contact your site nurse</span>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
