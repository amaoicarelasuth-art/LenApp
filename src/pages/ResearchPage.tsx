import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Users, ShieldCheck, HeartPulse, Activity, Target } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ResearchPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-12 transition-colors duration-300">
      {/* Header */}
      <div className="bg-slate-900 text-white pt-12 pb-20 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500 rounded-full blur-3xl opacity-20 -mr-32 -mt-32"></div>
        
        <div className="flex justify-between items-center relative z-10 mb-8">
          <Link to="/" className="p-2 bg-white/10 rounded-full ml-[-8px]">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <span className="text-xs font-bold uppercase tracking-widest text-brand-400">Research Mode</span>
          <div className="w-9"></div>
        </div>

        <div className="relative z-10">
          <h1 className="text-3xl font-bold mb-2">Simulated Study Dashboard</h1>
          <p className="text-slate-400 text-sm">Evaluating the Lenacapavir PrEP mHealth intervention across Lagos & Ogun.</p>
        </div>
      </div>

      {/* Main Stats */}
      <div className="px-6 -mt-10 relative z-20 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <StatCard 
            icon={<Target className="w-5 h-5 text-brand-600" />}
            label="Uptake Rate"
            value="84%"
            trend="+12% from baseline"
            color="bg-brand-50"
          />
          <StatCard 
            icon={<ShieldCheck className="w-5 h-5 text-green-600" />}
            label="Adherence"
            value="92%"
            trend="Measured by on-time visits"
            color="bg-green-50"
          />
          <StatCard 
            icon={<HeartPulse className="w-5 h-5 text-blue-600" />}
            label="Retention"
            value="89%"
            trend="Active in last 90 days"
            color="bg-blue-50"
          />
          <StatCard 
            icon={<Users className="w-5 h-5 text-orange-600" />}
            label="Total Enrolled"
            value="3,270"
            trend="Across 22 facilities"
            color="bg-orange-50"
          />
        </div>

        {/* Demo Chart: Age Demographics */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 mt-6 transition-colors duration-300">
          <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-6">Age Demographics</h3>
          <div className="space-y-4">
            <BarRow label="15-19" percentage={45} color="bg-brand-500" />
            <BarRow label="20-24" percentage={35} color="bg-blue-500" />
            <BarRow label="25-30" percentage={20} color="bg-orange-500" />
          </div>
        </div>

        {/* Scalability Layer */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 mt-4 space-y-4 transition-colors duration-300">
          <h3 className="font-bold text-slate-800 dark:text-slate-100">Deployment Scalability</h3>
          
          <div className="p-4 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div>
              <p className="font-bold text-slate-800 dark:text-slate-200">Lagos State</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">14 Active Facilities</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-brand-600">2,450</p>
              <p className="text-[10px] text-slate-400 uppercase">Enrolled</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div>
              <p className="font-bold text-slate-800 dark:text-slate-200">Ogun State</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">8 Active Facilities</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-blue-600">820</p>
              <p className="text-[10px] text-slate-400 uppercase">Enrolled</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, trend, color }: { icon: React.ReactNode, label: string, value: string, trend: string, color: string }) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 shadow-sm border border-slate-100 dark:border-slate-800 transition-colors duration-300">
      <div className={`w-10 h-10 ${color} rounded-xl flex items-center justify-center mb-4`}>
        {icon}
      </div>
      <p className="text-2xl font-bold text-slate-900 dark:text-white">{value}</p>
      <p className="text-sm font-bold text-slate-700 dark:text-slate-300">{label}</p>
      <p className="text-xs text-slate-400 mt-1">{trend}</p>
    </div>
  );
}

function BarRow({ label, percentage, color }: { label: string, percentage: number, color: string }) {
  return (
    <div className="flex items-center gap-4">
      <span className="text-sm font-medium text-slate-600 dark:text-slate-300 w-12">{label}</span>
      <div className="flex-1 h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className={`h-full ${color} rounded-full`}
        />
      </div>
      <span className="text-xs font-bold text-slate-500 w-8">{percentage}%</span>
    </div>
  );
}
