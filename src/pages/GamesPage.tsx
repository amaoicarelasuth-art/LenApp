import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gamepad2, Award, Zap, Trophy, ChevronRight, Play, Shield, Heart, Bell, Info } from 'lucide-react';
import { User } from '../types';
import AppLayout from '../components/AppLayout';
import { cn } from '../lib/utils';

export default function GamesPage({ user }: { user: User }) {
  const [points, setPoints] = useState(450);
  const [activeGame, setActiveGame] = useState<string | null>(null);
  const [showRewardSuccess, setShowRewardSuccess] = useState<string | null>(null);
  const [quizStep, setQuizStep] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [memoryCards, setMemoryCards] = useState<{ id: number, icon: any, flipped: boolean, matched: boolean }[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);

  const handleRedeem = (reward: { label: string, cost: number }) => {
    if (points >= reward.cost) {
      setPoints(p => p - reward.cost);
      setShowRewardSuccess(reward.label);
    }
  };

  const quizQuestions = [
    {
      question: "How often is the Lenacapavir PrEP injection administered?",
      options: ["Every month", "Every 3 months", "Every 6 months", "Once a year"],
      correct: 2
    },
    {
      question: "PrEP stands for Pre-Exposure Prophylaxis. What does it do?",
      options: ["Cures HIV", "Prevents HIV infection", "Treats STIs", "Boosts general immunity"],
      correct: 1
    },
    {
      question: "Can you stop using PrEP without consulting a doctor?",
      options: ["Yes, anytime", "Only if you feel healthy", "No, always consult your nurse/doctor", "Only if you are traveling"],
      correct: 2
    }
  ];

  const startMemoryGame = () => {
    const icons = [<Shield />, <Heart />, <Zap />, <Award />, <Bell />, <Info />];
    const deck = [...icons, ...icons]
      .sort(() => Math.random() - 0.5)
      .map((icon, i) => ({ id: i, icon, flipped: false, matched: false }));
    setMemoryCards(deck);
    setFlippedIndices([]);
    setActiveGame('memory');
  };

  const handleMemoryClick = (index: number) => {
    if (flippedIndices.length === 2 || memoryCards[index].flipped || memoryCards[index].matched) return;

    const newCards = [...memoryCards];
    newCards[index].flipped = true;
    setMemoryCards(newCards);

    const newFlipped = [...flippedIndices, index];
    setFlippedIndices(newFlipped);

    if (newFlipped.length === 2) {
      const [first, second] = newFlipped;
      if (memoryCards[first].icon.type === memoryCards[second].icon.type) {
        setTimeout(() => {
          const matchedCards = [...memoryCards];
          matchedCards[first].matched = true;
          matchedCards[second].matched = true;
          setMemoryCards(matchedCards);
          setFlippedIndices([]);
          if (matchedCards.every(c => c.matched)) {
            setPoints(p => p + 30);
            setActiveGame(null);
          }
        }, 500);
      } else {
        setTimeout(() => {
          const resetCards = [...memoryCards];
          resetCards[first].flipped = false;
          resetCards[second].flipped = false;
          setMemoryCards(resetCards);
          setFlippedIndices([]);
        }, 1000);
      }
    }
  };

  const games = [
    { id: 'quiz', title: 'Health Quiz', description: 'Test your knowledge on PrEP and sexual health.', points: 50, icon: <Zap className="w-6 h-6" />, action: () => { setQuizStep(0); setQuizScore(0); setActiveGame('quiz'); } },
    { id: 'memory', title: 'Memory Match', description: 'Match health icons to win points.', points: 30, icon: <Trophy className="w-6 h-6" />, action: startMemoryGame },
  ];

  const rewards = [
    { id: 'data1', label: '1GB Data Bundle', cost: 1000 },
    { id: 'data2', label: '500MB Data Bundle', cost: 500 },
  ];

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="pt-4">
          <h1 className="text-2xl font-bold text-slate-900">Play & Earn</h1>
          <p className="text-slate-500 text-sm">Engage with health tips and earn data bundles.</p>
        </div>

        {/* Tier & Points Card */}
        <div className={cn(
          "rounded-3xl p-6 text-white shadow-lg flex flex-col gap-4",
          points >= 600 ? "bg-gradient-to-br from-yellow-400 to-yellow-600 shadow-yellow-200" :
          points >= 300 ? "bg-gradient-to-br from-slate-300 to-slate-500 shadow-slate-200" :
          "bg-gradient-to-br from-orange-400 to-orange-700 shadow-orange-200"
        )}>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest opacity-90 mb-1">Current Tier</p>
              <h2 className="text-2xl font-bold flex items-center gap-2">
                {points >= 600 ? 'Gold Member' : points >= 300 ? 'Silver Member' : 'Bronze Member'}
                <Trophy className="w-5 h-5 text-white" />
              </h2>
            </div>
            <div className="text-right">
              <p className="text-xs font-bold uppercase tracking-widest opacity-90 mb-1">Streak</p>
              <div className="bg-white/20 px-3 py-1 rounded-lg flex items-center gap-1">
                <Zap className="w-4 h-4 text-yellow-300" />
                <span className="font-bold">{user.streak || 0} Days</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-end justify-between mt-4">
             <div>
               <p className="text-[10px] font-bold uppercase mb-1 opacity-80">Available Points</p>
               <p className="text-4xl font-bold">{points}</p>
             </div>
             {points < 600 && (
                <div className="text-right text-xs font-medium opacity-90 space-y-1">
                  <p>{600 - points} pts to next tier</p>
                  <div className="w-24 h-2 bg-black/20 rounded-full overflow-hidden">
                    <div className="h-full bg-white rounded-full" style={{ width: `${(points % 300) / 3}0%` }}></div>
                  </div>
                </div>
             )}
          </div>
        </div>

        {/* Games List */}
        <div className="space-y-4">
          <h3 className="font-bold text-slate-800">Active Challenges</h3>
          {games.map(g => (
            <button
              key={g.id}
              onClick={g.action}
              className="w-full flex items-center gap-4 p-5 bg-white rounded-3xl border border-slate-100 shadow-sm active:scale-[0.98] transition-all text-left"
            >
              <div className="w-12 h-12 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-600">
                {g.icon}
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-slate-800">{g.title}</h3>
                <p className="text-xs text-slate-500">{g.description}</p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="text-xs font-bold text-brand-600">+{g.points} pts</span>
                <Play className="w-4 h-4 text-slate-300" />
              </div>
            </button>
          ))}
        </div>

        {/* Rewards */}
        <div className="space-y-4">
          <h3 className="font-bold text-slate-800">Redeem Rewards</h3>
          <div className="grid grid-cols-2 gap-4">
            {rewards.map(r => (
              <div key={r.id} className="bg-white rounded-3xl p-4 border border-slate-100 shadow-sm flex flex-col items-center text-center gap-2">
                <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-400">
                  <Zap className="w-5 h-5" />
                </div>
                <p className="text-xs font-bold text-slate-800">{r.label}</p>
                <button 
                  onClick={() => handleRedeem(r)}
                  disabled={points < r.cost}
                  className={cn(
                    "w-full py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all",
                    points >= r.cost ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-400"
                  )}
                >
                  {r.cost} Points
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Referral Section */}
        <div className="bg-slate-900 rounded-3xl p-6 text-white space-y-4">
          <h3 className="font-bold">Need Urgent Help?</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            If you are experiencing a crisis or need immediate support for GBV, contact Mirabel Center.
          </p>
          <div className="space-y-2">
            <ReferralLink label="Mirabel Center (GBV)" url="https://mirabelcentre.org/" />
            <ReferralLink label="Asido Foundation (Mental Health)" url="https://asidofoundation.com/" />
            <ReferralLink label="Hello Lagos (Psychiatrist)" url="https://lagosministryofhealth.org/adolescent-sexuality-and-reproductive-health-hello-lagos/" />
          </div>
        </div>
      </div>

      {/* Game Modals */}
      <AnimatePresence>
        {showRewardSuccess && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-8 max-w-sm w-full text-center space-y-6"
            >
              <div className="w-20 h-20 bg-green-100 rounded-3xl flex items-center justify-center mx-auto text-green-600">
                <Award className="w-10 h-10" />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-slate-900">Redeemed!</h2>
                <p className="text-slate-500 text-sm">Your {showRewardSuccess} has been prepared.</p>
              </div>
              <a 
                href={`https://wa.me/2348000000000?text=Hello%20Team%20Lead,%20I've%20completed%20my%20tasks%20on%20LENApp%20and%20want%20to%20claim%20my%20reward:%20${showRewardSuccess}!`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setShowRewardSuccess(null)} 
                className="w-full btn-primary py-4 block"
              >
                Claim on WhatsApp
              </a>
              <button 
                onClick={() => setShowRewardSuccess(null)} 
                className="w-full text-slate-500 font-bold hover:underline"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
        {activeGame === 'quiz' && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-8 max-w-sm w-full space-y-6"
            >
              {quizStep < quizQuestions.length ? (
                <>
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-brand-600 uppercase">Question {quizStep + 1} of {quizQuestions.length}</span>
                    <h2 className="text-xl font-bold text-slate-900">{quizQuestions[quizStep].question}</h2>
                  </div>
                  <div className="space-y-3">
                    {quizQuestions[quizStep].options.map((opt, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          if (i === quizQuestions[quizStep].correct) setQuizScore(s => s + 1);
                          setQuizStep(s => s + 1);
                        }}
                        className="w-full p-4 text-left border border-slate-200 rounded-2xl hover:bg-brand-50 hover:border-brand-200 transition-all font-medium text-slate-700"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <div className="text-center space-y-6">
                  <div className="w-20 h-20 bg-brand-100 rounded-3xl flex items-center justify-center mx-auto text-brand-600">
                    <Trophy className="w-10 h-10" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-2xl font-bold text-slate-900">Quiz Complete!</h2>
                    <p className="text-slate-500">You scored {quizScore} out of {quizQuestions.length}</p>
                  </div>
                  <button 
                    onClick={() => {
                      if (quizScore === quizQuestions.length) setPoints(p => p + 50);
                      setActiveGame(null);
                    }}
                    className="w-full btn-primary py-4"
                  >
                    {quizScore === quizQuestions.length ? 'Claim 50 Points' : 'Close'}
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}

        {activeGame === 'memory' && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-6 max-w-sm w-full space-y-6"
            >
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-slate-900">Memory Match</h2>
                <button onClick={() => setActiveGame(null)} className="text-slate-400 font-bold">Exit</button>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {memoryCards.map((card, i) => (
                  <button
                    key={i}
                    onClick={() => handleMemoryClick(i)}
                    className={cn(
                      "aspect-square rounded-2xl flex items-center justify-center transition-all duration-300",
                      card.flipped || card.matched ? "bg-brand-600 text-white rotate-0" : "bg-slate-100 text-transparent rotate-180"
                    )}
                  >
                    {(card.flipped || card.matched) && card.icon}
                  </button>
                ))}
              </div>
              <p className="text-center text-xs text-slate-500">Match all pairs to win 30 points!</p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </AppLayout>
  );
}

function ReferralLink({ label, url }: { label: string, url: string }) {
  return (
    <a 
      href={url} 
      target="_blank" 
      rel="noopener noreferrer"
      className="w-full flex items-center justify-between p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-colors"
    >
      <span className="text-xs font-medium">{label}</span>
      <ChevronRight className="w-4 h-4 opacity-50" />
    </a>
  );
}
