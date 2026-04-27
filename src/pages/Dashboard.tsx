import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Bell, ChevronRight, Award, Info, MessageSquare, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { User, Visit } from '../types';
import AppLayout from '../components/AppLayout';
import AppIcon from '../components/AppIcon';
import { cn } from '../lib/utils';

export default function Dashboard({ user, onLogout }: { user: User, onLogout: () => void }) {
  const [nextVisit, setNextVisit] = useState<Visit>({
    id: '1',
    userId: user.id,
    date: '2026-05-15',
    type: 'injection',
    status: 'scheduled',
    location: user.injectionSite || 'GH-Gbagada'
  });

  const [showCalendar, setShowCalendar] = useState(false);

  // Intervention Logic
  let alertStyle = "bg-brand-600 text-white shadow-brand-100";
  let alertTitle = "Medication Progress";
  let alertIcon = <Bell className="w-5 h-5" />;
  let alertMessage = "You're on track. Month 1 completed, 5 months to go in this cycle.";

  if (user.retentionStatus === 'at_risk') {
    alertStyle = "bg-orange-500 text-white shadow-orange-100";
    alertTitle = "Missed Window";
    alertIcon = <Info className="w-5 h-5" />;
    alertMessage = "We missed you at your last appointment! Delaying your injection can lower your protection. Let's reschedule easily today.";
  } else if (user.retentionStatus === 'disengaged') {
    alertStyle = "bg-red-500 text-white shadow-red-100";
    alertTitle = "Protection Dropping";
    alertIcon = <Info className="w-5 h-5" />;
    alertMessage = "Your Lenacapavir protection might be compromised. Chat with peer navigator Chika now for a totally judgment-free resync.";
  } else if (user.streak && user.streak > 10) {
    alertStyle = "bg-green-600 text-white shadow-green-100";
    alertTitle = "Habit Hero!";
    alertIcon = <Award className="w-5 h-5 text-yellow-300" />;
    alertMessage = `You have an incredible ${user.streak}-day streak! You are fully protected and owning your health. Keep earning those points!`;
  }

  return (
    <AppLayout onLogout={onLogout}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between pt-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Hello, {user.name}</h1>
            <p className="text-sm font-bold text-brand-600 dark:text-brand-400 mt-1">Participant ID: {user.id}</p>
            <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">Stay healthy, stay protected.</p>
          </div>
          <AppIcon type={user.appIcon || 'default'} className="w-12 h-12" iconClassName="w-6 h-6" />
        </div>

        {/* Intervention Engine */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn("rounded-3xl p-6 shadow-lg", alertStyle)}
        >
          <div className="flex items-center gap-2 mb-2">
            {alertIcon}
            <span className="font-bold uppercase tracking-wider text-xs opacity-90">{alertTitle}</span>
          </div>
          <p className="text-sm font-medium opacity-95 leading-relaxed">
            {alertMessage}
          </p>
          {user.retentionStatus === 'at_risk' && (
             <button onClick={() => setShowCalendar(true)} className="mt-4 bg-white/20 px-4 py-2 rounded-xl text-xs font-bold hover:bg-white/30 transition-colors">
               Reschedule Now
             </button>
          )}
        </motion.div>

        {/* Next Visit / Cycle Visual */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm transition-colors duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-brand-600 dark:text-brand-400" />
              <h3 className="font-bold text-slate-800 dark:text-slate-100">Injection Cycle</h3>
            </div>
            <span className="text-xs font-bold text-brand-600 bg-brand-50 px-2 py-1 rounded-lg">DOSE 2</span>
          </div>

          <div className="flex items-center gap-2 mb-6">
             <div className="flex-1 flex flex-col items-center gap-1">
                <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center">
                  <Award className="w-4 h-4" />
                </div>
                <div className="text-[10px] font-bold text-slate-500 text-center">INITIATION<br/>(COMPLETED)</div>
             </div>
             <div className="w-8 h-1 bg-green-500 rounded-full"></div>
             <div className="flex-1 flex flex-col items-center gap-1">
                <div className="w-8 h-8 rounded-full bg-brand-100 border-2 border-brand-500 flex items-center justify-center">
                  <div className="w-3 h-3 bg-brand-500 rounded-full"></div>
                </div>
                <div className="text-[10px] font-bold text-brand-600 text-center">MONTH 6<br/>(UPCOMING)</div>
             </div>
             <div className="w-8 h-1 bg-slate-100 rounded-full"></div>
             <div className="flex-1 flex flex-col items-center gap-1">
                <div className="w-8 h-8 rounded-full bg-slate-100 border-2 border-slate-200"></div>
                <div className="text-[10px] font-bold text-slate-400 text-center">MONTH 12<br/>(LOCKED)</div>
             </div>
          </div>
          
          <div className="flex items-end justify-between bg-slate-50 dark:bg-slate-800 p-4 rounded-2xl transition-colors duration-300">
            <div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">May 15</p>
              <p className="text-brand-600 dark:text-brand-400 text-xs font-bold mt-1 flex items-center gap-1">
                <MapPin className="w-3 h-3" /> {nextVisit.location}
              </p>
            </div>
            <button 
              onClick={() => setShowCalendar(true)}
              className="btn-secondary py-2 px-4 text-xs"
            >
              Change
            </button>
          </div>
        </div>

        {/* Calendar Modal */}
        <AnimatePresence>
          {showCalendar && (
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-6">
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white dark:bg-slate-900 rounded-3xl p-8 max-w-sm w-full space-y-6 transition-colors duration-300 border border-slate-100 dark:border-slate-800"
              >
                <div className="text-center space-y-2">
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">Select New Date</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Pick a date for your next injection.</p>
                </div>
                
                <div className="grid grid-cols-7 gap-2 text-center">
                  {['S','M','T','W','T','F','S'].map((d, i) => <div key={`${d}-${i}`} className="text-[10px] font-bold text-slate-400 dark:text-slate-500">{d}</div>)}
                  {Array.from({ length: 31 }).map((_, i) => (
                    <button 
                      key={i} 
                      onClick={() => {
                        setNextVisit({ ...nextVisit, date: `2026-05-${i+1}` });
                        setShowCalendar(false);
                      }}
                      className={cn(
                        "aspect-square flex items-center justify-center rounded-lg text-sm font-medium transition-colors",
                        i + 1 === 15 ? "bg-brand-600 text-white" : "hover:bg-brand-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
                      )}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>

                <button 
                  onClick={() => setShowCalendar(false)}
                  className="w-full btn-secondary py-3"
                >
                  Cancel
                </button>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Health Tips */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-800 dark:text-slate-100">Health Tips</h3>
            <Link to="/games" className="text-brand-600 dark:text-brand-400 text-sm font-bold">View All</Link>
          </div>
          
          <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
            <TipCard 
              title="Hydration" 
              content="Drink at least 8 glasses of water daily for better skin and energy."
              color="bg-blue-50 text-blue-700"
            />
            <TipCard 
              title="Nutrition" 
              content="Include more green leafy vegetables in your meals this week."
              color="bg-green-50 text-green-700"
            />
            <TipCard 
              title="Mental Health" 
              content="Take 5 minutes to breathe deeply if you feel stressed today."
              color="bg-purple-50 text-purple-700"
            />
          </div>
        </div>

        {/* Community Support */}
        <div className="bg-gradient-to-br from-green-500 to-green-700 rounded-3xl p-6 text-white shadow-lg flex items-center justify-between transition-transform active:scale-[0.98]">
          <div className="space-y-1">
            <h3 className="font-bold text-lg">Community Support</h3>
            <p className="text-xs opacity-90">Join our WhatsApp group to connect with peers and experts.</p>
          </div>
          <a 
            href="https://chat.whatsapp.com/invite_link_here" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-white text-green-700 px-4 py-2 rounded-xl text-xs font-bold hover:bg-green-50 transition-colors shadow-sm whitespace-nowrap"
          >
            Join Group
          </a>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <QuickAction 
            icon={<Info className="w-5 h-5" />} 
            label="About Len" 
            path="/assessments"
          />
          <QuickAction 
            icon={<MessageSquare className="w-5 h-5" />} 
            label="Chat Nurse" 
            path="/chat"
          />
        </div>
      </div>
    </AppLayout>
  );
}

function TipCard({ title, content, color }: { title: string, content: string, color: string }) {
  return (
    <div className={cn("min-w-[200px] p-4 rounded-2xl flex flex-col justify-between h-32 transition-colors duration-300", color)}>
      <h4 className="font-bold text-sm uppercase tracking-wider">{title}</h4>
      <p className="text-xs leading-relaxed font-medium">{content}</p>
    </div>
  );
}

function QuickAction({ icon, label, path }: { icon: React.ReactNode, label: string, path: string }) {
  return (
    <Link to={path} className="flex items-center gap-3 p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm active:scale-95 transition-all">
      <div className="text-brand-600 dark:text-brand-400">{icon}</div>
      <span className="font-bold text-slate-700 dark:text-slate-200 text-sm">{label}</span>
    </Link>
  );
}
