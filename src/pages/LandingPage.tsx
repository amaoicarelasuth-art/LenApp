import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Shield, Heart, Clock, MessageSquare } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import AppIcon from '../components/AppIcon';
import { User } from '../types';

export default function LandingPage() {
  const navigate = useNavigate();
  const [appIcon, setAppIcon] = useState<'default' | 'circle' | 'square' | 'abstract'>('default');

  useEffect(() => {
    const savedUser = localStorage.getItem('lenapp_user');
    if (savedUser) {
      const user: User = JSON.parse(savedUser);
      if (user.appIcon) setAppIcon(user.appIcon);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full space-y-8"
      >
        <div className="flex justify-center">
          <AppIcon type={appIcon} className="w-20 h-20" />
        </div>
        
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900">LENAPP</h1>
          <p className="text-slate-500 text-lg">Your confidential health companion for Lenacapavir PrEP.</p>
        </div>

        <div className="grid grid-cols-2 gap-4 py-8">
          <FeatureCard icon={<Heart className="w-5 h-5" />} label="Confidential" />
          <FeatureCard icon={<Clock className="w-5 h-5" />} label="Reminders" />
          <FeatureCard icon={<MessageSquare className="w-5 h-5" />} label="Expert Chat" />
          <FeatureCard icon={<Shield className="w-5 h-5" />} label="Secure" />
        </div>

        <div className="space-y-4">
          <Link 
            to="/consent" 
            className="block w-full btn-primary py-4 text-lg"
          >
            Get Started
          </Link>
          <div className="grid grid-cols-2 gap-4">
            <Link 
              to="/login" 
              className="btn-secondary py-4 text-lg"
            >
              Sign In
            </Link>
            <button 
              onClick={() => {
                const mockUser = {
                  id: 'demo-' + Math.random().toString(36).substr(2, 4),
                  name: 'Demo User',
                  email: 'demo@lenapp.org',
                  role: 'participant',
                  baselineCompleted: true,
                  consented: true,
                  appIcon: 'default',
                  retentionStatus: 'active',
                  adherenceRate: 98,
                  tier: 'Gold',
                  streak: 15,
                  points: 450
                };
                localStorage.setItem('lenapp_user', JSON.stringify(mockUser));
                // Reload to refresh the whole App state context
                window.location.href = '/dashboard';
              }}
              className="bg-slate-900 text-white py-4 rounded-2xl font-bold text-lg hover:bg-slate-800 transition-colors"
            >
              Quick Demo
            </button>
          </div>
          <Link 
            to="/research" 
            className="block w-full py-3 mt-4 text-sm font-bold text-slate-500 bg-slate-100 rounded-2xl hover:bg-slate-200 transition-colors"
          >
            Open Research Dashboard
          </Link>
        </div>
        
        <p className="text-xs text-slate-400 pt-8">
          By continuing, you agree to our terms and privacy policy.
        </p>
      </motion.div>
    </div>
  );
}

function FeatureCard({ icon, label }: { icon: React.ReactNode, label: string }) {
  return (
    <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center gap-2">
      <div className="text-brand-500">{icon}</div>
      <span className="text-sm font-medium text-slate-600">{label}</span>
    </div>
  );
}
