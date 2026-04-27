import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Settings as SettingsIcon, User as UserIcon, Bell, Shield, LogOut, Palette, ChevronRight, WifiOff, Moon, Phone } from 'lucide-react';
import { User } from '../types';
import AppLayout from '../components/AppLayout';
import AppIcon from '../components/AppIcon';
import { cn } from '../lib/utils';

export default function SettingsPage({ user, onUpdate, onLogout }: { user: User, onUpdate: (user: User) => void, onLogout?: () => void }) {
  const [icon, setIcon] = useState(user.appIcon || 'default');
  const [lowData, setLowData] = useState(user.lowDataMode || false);
  const [isDark, setIsDark] = useState(user.theme === 'dark');
  const [showModal, setShowModal] = useState<'notifications' | 'privacy' | 'data' | null>(null);

  const icons = [
    { id: 'default', label: 'Default', color: 'bg-brand-600' },
    { id: 'circle', label: 'Circle', color: 'bg-slate-400 rounded-full' },
    { id: 'square', label: 'Square', color: 'bg-slate-800' },
    { id: 'abstract', label: 'Abstract', color: 'bg-gradient-to-br from-purple-500 to-pink-500' },
  ];

  const handleIconChange = (id: string) => {
    setIcon(id as any);
    onUpdate({ ...user, appIcon: id as any });
  };

  return (
    <AppLayout onLogout={onLogout}>
      <div className="space-y-6">
        <div className="pt-4">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Settings</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Manage your profile and privacy.</p>
        </div>

        {/* Profile Card */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4 transition-colors duration-300">
          <div className="w-16 h-16 bg-brand-100 dark:bg-brand-900/40 rounded-2xl flex items-center justify-center text-brand-600 dark:text-brand-400">
            <UserIcon className="w-8 h-8" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white">{user.name}</h3>
            <p className="text-sm font-bold text-brand-600 dark:text-brand-400 mt-1">Participant ID: {user.id}</p>
            {user.email && <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{user.email}</p>}
          </div>
        </div>

        {/* Support & Referrals Section */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm space-y-4 transition-colors duration-300">
          <div className="flex items-center gap-2">
            <Phone className="w-5 h-5 text-brand-600 dark:text-brand-400" />
            <h3 className="font-bold text-slate-800 dark:text-slate-100">Support & Referrals</h3>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Need urgent help? Contact our partners directly.</p>
          
          <div className="space-y-2">
            <ReferralLink label="Mirabel Center (GBV)" phone="+2348100000000" />
            <ReferralLink label="Asido Foundation (Mental Health)" phone="+2348111111111" />
            <ReferralLink label="Hello Lagos (Health Services)" phone="+2348222222222" />
          </div>
        </div>

        {/* Discreet Mode */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm space-y-4 transition-colors duration-300">
          <div className="flex items-center gap-2">
            <Palette className="w-5 h-5 text-brand-600 dark:text-brand-400" />
            <h3 className="font-bold text-slate-800 dark:text-slate-100">Discreet App Icon</h3>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Change how LENAPP looks on your home screen to maintain privacy.</p>
          
          <div className="grid grid-cols-4 gap-4">
            {icons.map(i => (
              <button
                key={i.id}
                onClick={() => handleIconChange(i.id)}
                className={cn(
                  "flex flex-col items-center gap-2 p-2 rounded-2xl transition-all",
                  icon === i.id ? "bg-brand-50 ring-2 ring-brand-500" : "hover:bg-slate-50 dark:hover:bg-slate-800"
                )}
              >
                <AppIcon type={i.id as any} className="w-10 h-10" iconClassName="w-5 h-5" />
                <span className="text-[10px] font-bold uppercase text-slate-500">{i.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Injection Site */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm space-y-4 transition-colors duration-300">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-brand-600 dark:text-brand-400" />
            <h3 className="font-bold text-slate-800 dark:text-slate-100">Injection Site</h3>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Select your preferred clinical site for receiving doses.</p>
          
          <div className="grid grid-cols-2 gap-3">
            {['GH-Gbagada', 'GH-Ikorodu'].map(site => (
              <button
                key={site}
                onClick={() => onUpdate({ ...user, injectionSite: site as any })}
                className={cn(
                  "py-3 px-4 rounded-xl border font-bold text-sm transition-all",
                  user.injectionSite === site ? "bg-brand-600 border-brand-600 text-white" : "bg-white border-slate-200 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                )}
              >
                {site}
              </button>
            ))}
          </div>
        </div>

        {/* Settings List */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col transition-colors duration-300">
          <SettingsItem 
            icon={<Bell className="w-5 h-5" />} 
            label="Notifications" 
            onClick={() => setShowModal('notifications')}
          />
          <SettingsItem 
            icon={<Shield className="w-5 h-5" />} 
            label="Privacy Policy" 
            onClick={() => setShowModal('privacy')}
          />
          {/* Low Data Mode Toggle Inline */}
          <div className="w-full flex items-center justify-between p-5 border-b border-slate-50 dark:border-slate-800/50">
            <div className="flex items-center gap-4 text-slate-600 dark:text-slate-300">
              <WifiOff className="w-5 h-5" />
              <div className="text-left">
                <span className="font-bold text-sm block leading-none text-slate-900 dark:text-white">Low Data Mode</span>
                <span className="text-[10px] text-slate-400 dark:text-slate-500">Reduce payload & disable heavy media</span>
              </div>
            </div>
            <button 
              onClick={() => {
                setLowData(!lowData);
                onUpdate({...user, lowDataMode: !lowData});
              }}
              className={cn("w-12 h-6 rounded-full relative transition-colors", lowData ? "bg-brand-600" : "bg-slate-200 dark:bg-slate-700")}
            >
               <div className={cn("w-4 h-4 bg-white rounded-full absolute top-1 transition-all", lowData ? "right-1" : "left-1")} />
            </button>
          </div>

          {/* Theme Toggle Inline */}
          <div className="w-full flex items-center justify-between p-5 border-b border-slate-50 dark:border-slate-800/50">
            <div className="flex items-center gap-4 text-slate-600 dark:text-slate-300">
              <Moon className="w-5 h-5" />
              <div className="text-left">
                <span className="font-bold text-sm block leading-none text-slate-900 dark:text-white">Dark Mode</span>
                <span className="text-[10px] text-slate-400 dark:text-slate-500">Premium dark theme</span>
              </div>
            </div>
            <button 
              onClick={() => {
                setIsDark(!isDark);
                onUpdate({...user, theme: !isDark ? 'dark' : 'light'});
              }}
              className={cn("w-12 h-6 rounded-full relative transition-colors", isDark ? "bg-brand-600" : "bg-slate-200 dark:bg-slate-700")}
            >
               <div className={cn("w-4 h-4 bg-white rounded-full absolute top-1 transition-all", isDark ? "right-1" : "left-1")} />
            </button>
          </div>

          <SettingsItem 
            icon={<LogOut className="w-5 h-5" />} 
            label="Sign Out" 
            color="text-red-500 dark:text-red-400" 
            onClick={onLogout}
          />
        </div>

        <div className="text-center pt-4">
          <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">LENAPP v1.0.0</p>
        </div>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-slate-900 rounded-3xl p-8 max-w-sm w-full space-y-6 transition-colors duration-300 border border-slate-100 dark:border-slate-800"
            >
              <div className="text-center space-y-2">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white capitalize">{showModal}</h2>
                <div className="text-sm text-slate-500 text-left space-y-4 max-h-[40vh] overflow-y-auto pr-2">
                  {showModal === 'notifications' ? (
                    <>
                      <p>Manage how you receive alerts for your next injection dose.</p>
                      <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                        <span className="font-medium">Push Notifications</span>
                        <div className="w-10 h-5 bg-brand-600 rounded-full relative">
                          <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full" />
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                        <span className="font-medium">Discreet Mode</span>
                        <div className="w-10 h-5 bg-brand-600 rounded-full relative">
                          <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full" />
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <p>Your privacy is our top priority. LENAPP is designed to be a safe space for your health journey.</p>
                      <p>1. Data Encryption: All health records are encrypted.</p>
                      <p>2. Confidentiality: We use neutral language for all medication-related alerts.</p>
                      <p>3. Control: You can delete your account and data at any time.</p>
                    </>
                  )}
                </div>
              </div>
              <button onClick={() => setShowModal(null)} className="w-full btn-primary py-4">Close</button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </AppLayout>
  );
}

function SettingsItem({ icon, label, color = "text-slate-600 dark:text-slate-300", onClick }: { icon: React.ReactNode, label: string, color?: string, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="w-full flex items-center justify-between p-5 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors border-b border-slate-50 dark:border-slate-800/50 last:border-none"
    >
      <div className="flex items-center gap-4">
        <div className={color}>{icon}</div>
        <span className={cn("font-bold text-sm", color)}>{label}</span>
      </div>
      <ChevronRight className="w-5 h-5 text-slate-300 dark:text-slate-600" />
    </button>
  );
}

function ReferralLink({ label, phone }: { label: string, phone: string }) {
  return (
    <a 
      href={`tel:${phone}`}
      className="w-full flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
    >
      <div className="flex items-center gap-3">
        <Phone className="w-4 h-4 text-brand-600 dark:text-brand-400" />
        <span className="text-sm font-bold text-slate-700 dark:text-slate-200">{label}</span>
      </div>
      <span className="text-xs text-slate-500 font-medium">{phone}</span>
    </a>
  );
}
