import { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { User } from '../types';
import { cn, generateIKD } from '../lib/utils';

export default function ConsentPage({ onComplete }: { onComplete: (user: User) => void }) {
  const [agreedPrivacy, setAgreedPrivacy] = useState(false);
  const [agreedClinical, setAgreedClinical] = useState(false);
  const [agreedResearch, setAgreedResearch] = useState(false);
  const navigate = useNavigate();

  const allAgreed = agreedPrivacy && agreedClinical && agreedResearch;

  const handleConsent = () => {
    const newUser: User = {
      id: generateIKD(),
      name: 'User',
      email: '',
      role: 'participant',
      baselineCompleted: false,
      consented: true,
      appIcon: 'default',
      retentionStatus: 'active',
      points: 0,
    };
    onComplete(newUser);
    navigate('/assessments');
  };

  return (
    <div className="min-h-screen bg-white p-6 flex flex-col">
      <div className="flex-1 max-w-md mx-auto w-full py-12">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div className="space-y-2">
            <h2 className="text-3xl font-bold text-slate-900">Informed Consent</h2>
            <p className="text-slate-500">Please review and accept our clinical and privacy terms before joining LENAPP.</p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-6 space-y-4 max-h-[50vh] overflow-y-auto border border-slate-100">
            <section className="space-y-2">
              <h3 className="font-bold text-slate-800 flex items-center gap-2"><span className="text-brand-600">1.</span> Privacy & Confidentiality</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Your data is encrypted. Discretion mode allows you to hide the app icon and avoid stigma. None of your data will be shared with unauthorized parties.
              </p>
            </section>
            
            <section className="space-y-2">
              <h3 className="font-bold text-slate-800 flex items-center gap-2"><span className="text-brand-600">2.</span> Clinical Assessment</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We collect baseline stats (e.g., LFT, STI) to ensure Lenacapavir PrEP is safe to initiate. This goes strictly to the certified nurses and doctors.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-bold text-slate-800 flex items-center gap-2"><span className="text-brand-600">3.</span> Research Study</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Anonymized adherence data (how often you attend appointments) will be used to improve PrEP accessibility for youth in Nigeria.
              </p>
            </section>
          </div>

          <div className="space-y-3">
             <ConsentCheckbox 
                label="I agree to the strict privacy and confidentiality protocols." 
                checked={agreedPrivacy} 
                onChange={() => setAgreedPrivacy(!agreedPrivacy)} 
             />
             <ConsentCheckbox 
                label="I consent to share baseline clinical health data with my clinic." 
                checked={agreedClinical} 
                onChange={() => setAgreedClinical(!agreedClinical)} 
             />
             <ConsentCheckbox 
                label="I agree to share anonymized adherence data for research." 
                checked={agreedResearch} 
                onChange={() => setAgreedResearch(!agreedResearch)} 
             />
          </div>

        </motion.div>
      </div>

      <div className="max-w-md mx-auto w-full pb-8">
        <button
          onClick={handleConsent}
          disabled={!allAgreed}
          className={cn(
            "w-full py-4 text-lg flex items-center justify-center gap-2 transition-all rounded-2xl font-bold",
            allAgreed ? "btn-primary active:scale-[0.98]" : "bg-slate-200 text-slate-400 cursor-not-allowed"
          )}
        >
          Accept & Continue
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

function ConsentCheckbox({ label, checked, onChange }: { label: string, checked: boolean, onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      className={cn(
        "flex items-start gap-3 p-4 rounded-2xl border transition-all text-left w-full",
        checked 
          ? "bg-brand-50 border-brand-200 ring-1 ring-brand-500/20" 
          : "bg-white border-slate-200 hover:border-brand-300"
      )}
    >
      <div className={cn(
        "mt-0.5 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors shrink-0",
        checked ? "bg-brand-600 border-brand-600" : "border-slate-300"
      )}>
        {checked && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
      </div>
      <span className={cn(
        "text-xs font-medium leading-tight",
        checked ? "text-brand-900" : "text-slate-600"
      )}>
        {label}
      </span>
    </button>
  );
}
