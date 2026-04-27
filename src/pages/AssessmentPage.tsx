import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ClipboardList, CheckCircle2, AlertCircle, ArrowRight, History, ExternalLink, Shield } from 'lucide-react';
import { User, Assessment } from '../types';
import AppLayout from '../components/AppLayout';
import { cn } from '../lib/utils';

export default function AssessmentPage({ user }: { user: User }) {
  const [activeTab, setActiveTab] = useState<'new' | 'history'>('new');
  const [selectedAssessment, setSelectedAssessment] = useState<string | null>(null);
  const [completedAssessments, setCompletedAssessments] = useState<Assessment[]>([]);

  const assessments = [
    { id: 'baseline', title: 'Baseline Health', description: 'HIV status, LFT, and medical records.', icon: <ClipboardList className="w-6 h-6" /> },
    { id: 'risk_barrier', title: 'Risk & Barrier Check', description: 'Identify challenges to staying on PrEP.', icon: <Shield className="w-6 h-6" /> },
    { id: 'gad7', title: 'GAD-7 Assessment', description: 'General Anxiety Disorder screening.', icon: <AlertCircle className="w-6 h-6" /> },
    { id: 'phq9', title: 'PHQ-9 Assessment', description: 'Depression screening and mental health.', icon: <History className="w-6 h-6" /> },
  ];

  const handleComplete = (type: string, result: any, score?: number) => {
    const newAssessment: Assessment = {
      id: Math.random().toString(36).substr(2, 9),
      userId: user.id,
      type: type as any,
      score,
      result,
      dateCompleted: new Date().toISOString(),
    };
    setCompletedAssessments([newAssessment, ...completedAssessments]);
    setSelectedAssessment(null);
    setActiveTab('history');
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="pt-4">
          <h1 className="text-2xl font-bold text-slate-900">Health Assessments</h1>
          <p className="text-slate-500 text-sm">Track your progress and clinical records.</p>
        </div>

        {/* Tabs */}
        <div className="flex p-1 bg-slate-200 rounded-xl">
          <button 
            onClick={() => setActiveTab('new')}
            className={cn(
              "flex-1 py-2 text-sm font-bold rounded-lg transition-all",
              activeTab === 'new' ? "bg-white text-brand-600 shadow-sm" : "text-slate-500"
            )}
          >
            New
          </button>
          <button 
            onClick={() => setActiveTab('history')}
            className={cn(
              "flex-1 py-2 text-sm font-bold rounded-lg transition-all",
              activeTab === 'history' ? "bg-white text-brand-600 shadow-sm" : "text-slate-500"
            )}
          >
            History
          </button>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'new' ? (
            <motion.div 
              key="new"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              {selectedAssessment ? (
                <AssessmentForm 
                  type={selectedAssessment} 
                  onCancel={() => setSelectedAssessment(null)}
                  onComplete={handleComplete}
                />
              ) : (
                assessments.map((a) => (
                  <button
                    key={a.id}
                    onClick={() => setSelectedAssessment(a.id)}
                    className="w-full flex items-center gap-4 p-5 bg-white rounded-3xl border border-slate-100 shadow-sm active:scale-[0.98] transition-all text-left"
                  >
                    <div className="w-12 h-12 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-600">
                      {a.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-slate-800">{a.title}</h3>
                      <p className="text-xs text-slate-500">{a.description}</p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-slate-300" />
                  </button>
                ))
              )}
            </motion.div>
          ) : (
            <motion.div 
              key="history"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              {completedAssessments.length === 0 ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto">
                    <History className="w-8 h-8 text-slate-300" />
                  </div>
                  <p className="text-slate-500 text-sm max-w-[200px] mx-auto">
                    No assessments completed yet. Start an assessment to track your health progress.
                  </p>
                </div>
              ) : (
                completedAssessments.map((a) => (
                  <div key={a.id} className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-brand-600 uppercase tracking-wider">{a.type}</span>
                      <span className="text-xs text-slate-400">{new Date(a.dateCompleted).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-slate-800">
                        {a.type === 'baseline' ? 'Baseline Records' : a.type.toUpperCase() + ' Result'}
                      </h4>
                      {a.score !== undefined && (
                        <span className="text-lg font-bold text-slate-900">Score: {a.score}</span>
                      )}
                    </div>
                    {a.score !== undefined && a.score >= 10 && (
                      <div className="p-3 bg-orange-50 rounded-xl border border-orange-100 flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 text-orange-600 mt-0.5" />
                        <div className="flex-1">
                          <p className="text-xs font-bold text-orange-800">Referral Recommended</p>
                          <p className="text-[10px] text-orange-700 leading-tight">
                            Based on your score, we recommend speaking with a counselor at Asido Foundation.
                          </p>
                        </div>
                        <a 
                          href="https://asidofoundation.com/" 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="text-orange-600"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                    )}
                  </div>
                ))
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AppLayout>
  );
}

function AssessmentForm({ type, onCancel, onComplete }: { type: string, onCancel: () => void, onComplete: (type: string, result: any, score?: number) => void }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<any>({});

  const baselineQuestions = [
    { id: 'hiv', label: 'HIV Status', type: 'select', options: ['Negative', 'Positive'], required: true },
    { id: 'lft', label: 'Liver Function Test (LFT)', type: 'select', options: ['Normal', 'Abnormal', 'Pending'], required: true },
    { id: 'injectionSite', label: 'Preferred Injection Site', type: 'select', options: ['GH-Gbagada', 'GH-Ikorodu'], required: true },
    { id: 'sti', label: 'Recent STI Information', type: 'text', placeholder: 'Any recent infections?' },
    { id: 'age', label: 'Age', type: 'number' },
    { id: 'gender', label: 'Gender Identity', type: 'select', options: ['Male', 'Female', 'Non-binary', 'Other'] },
    { id: 'location', label: 'Location', type: 'text' },
  ];

  const mentalHealthQuestions = [
    'Feeling nervous, anxious, or on edge',
    'Not being able to stop or control worrying',
    'Worrying too much about different things',
    'Trouble relaxing',
    'Being so restless that it is hard to sit still',
    'Becoming easily annoyed or irritable',
    'Feeling afraid as if something awful might happen',
  ];

  const riskQuestions = [
    { id: 'forgetting', label: 'Do you often forget to take daily medications?', type: 'select', options: ['Yes', 'No', 'Sometimes'] },
    { id: 'stigma', label: 'Are you concerned about others finding out you take PrEP?', type: 'select', options: ['Yes', 'No', 'Sometimes'] },
    { id: 'transport', label: 'Is traveling to the clinic difficult or expensive?', type: 'select', options: ['Yes', 'No', 'Sometimes'] },
    { id: 'side_effects', label: 'Are you worried about injection side effects?', type: 'select', options: ['Yes', 'No', 'Not sure'] },
  ];

  const handleNext = () => {
    if (type === 'baseline') {
      onComplete('baseline', answers);
    } else {
      const score = Object.values(answers as Record<string, any>).reduce((acc: number, val: any) => acc + (parseInt(val) || 0), 0);
      onComplete(type, answers, score);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-lg space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-slate-900 capitalize">{type} Assessment</h3>
        <button onClick={onCancel} className="text-slate-400 text-sm font-bold">Cancel</button>
      </div>

      <div className="space-y-4">
        {type === 'baseline' ? (
          baselineQuestions.map((q) => (
            <div key={q.id} className="space-y-1">
              <label className="text-sm font-bold text-slate-700">{q.label}</label>
              {q.type === 'select' ? (
                <select 
                  onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-slate-700"
                >
                  <option value="">Select option</option>
                  {q.options?.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              ) : (
                <input 
                  type={q.type}
                  placeholder={q.placeholder}
                  onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                />
              )}
            </div>
          ))
        ) : type === 'risk_barrier' ? (
          riskQuestions.map((q) => (
            <div key={q.id} className="space-y-2">
              <label className="text-sm font-medium text-slate-800 leading-tight block">{q.label}</label>
               <select 
                  onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold text-slate-700"
                >
                  <option value="">Select option</option>
                  {q.options?.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
            </div>
          ))
        ) : (
          <div className="space-y-6">
            <p className="text-xs text-slate-500 italic">Over the last 2 weeks, how often have you been bothered by the following problems?</p>
            {mentalHealthQuestions.map((q, i) => (
              <div key={i} className="space-y-2">
                <p className="text-sm font-medium text-slate-800">{q}</p>
                <div className="grid grid-cols-4 gap-2">
                  {[0, 1, 2, 3].map(val => (
                    <button
                      key={val}
                      onClick={() => setAnswers({ ...answers, [i]: val })}
                      className={cn(
                        "py-2 text-xs font-bold rounded-lg border transition-all",
                        answers[i] === val ? "bg-brand-600 border-brand-600 text-white" : "bg-white border-slate-200 text-slate-500"
                      )}
                    >
                      {val === 0 ? 'None' : val === 1 ? 'Several' : val === 2 ? 'Half' : 'Daily'}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <button 
        onClick={handleNext}
        className="w-full btn-primary py-4 text-lg"
      >
        Submit Assessment
      </button>
    </div>
  );
}
