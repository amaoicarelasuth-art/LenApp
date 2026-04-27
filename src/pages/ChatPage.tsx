import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, User as UserIcon, MapPin, MessageCircle, Shield, Mic, Square, Play, WifiOff } from 'lucide-react';
import { User, Message, PeerNavigator } from '../types';
import AppLayout from '../components/AppLayout';
import { cn } from '../lib/utils';

export default function ChatPage({ user }: { user: User }) {
  const [activeChat, setActiveChat] = useState<'nurse' | 'peer' | 'doctor' | 'counsellor'>('peer');
  const [message, setMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);

  React.useEffect(() => {
    let interval: any;
    if (isRecording) {
      interval = setInterval(() => setRecordingTime(t => t + 1), 1000);
    } else {
      setRecordingTime(0);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const [messages, setMessages] = useState<Message[]>([
    { id: '1', senderId: 'nurse', receiverId: user.id, text: 'Hello! I am Nurse Joy. How can I help you regarding your Lenacapavir dose today?', timestamp: new Date().toISOString(), status: 'sent' },
    { id: '2', senderId: 'peer', receiverId: user.id, text: 'Hi there! I am Chika, your peer navigator. This safe space is 100% stigma-free. Let us talk!', timestamp: new Date().toISOString(), status: 'sent' }
  ]);

  React.useEffect(() => {
    const handleOnline = () => {
      setMessages(prev => prev.map(m => m.status === 'pending' ? { ...m, status: 'sent' } : m));
    };
    window.addEventListener('online', handleOnline);
    return () => window.removeEventListener('online', handleOnline);
  }, []);

  const supportTeam = [
    { id: 'nurse', label: 'Nurse', icon: <Shield className="w-4 h-4" /> },
    { id: 'doctor', label: 'Doctor', icon: <UserIcon className="w-4 h-4" /> },
    { id: 'counsellor', label: 'Adherence Counsellor', icon: <MessageCircle className="w-4 h-4" /> },
  ];

  const peerNavigators: PeerNavigator[] = [
    { id: '1', name: 'Chika (Peer Navigator)', location: 'Gbagada' },
    { id: '2', name: 'Tobi (Peer Navigator)', location: 'Ikorodu' },
  ];

  const handleSendMessage = (e?: React.FormEvent, isAudio = false) => {
    if (e) e.preventDefault();
    if (!isAudio && !message.trim()) return;

    const isOffline = !navigator.onLine;

    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: user.id,
      receiverId: activeChat,
      text: isAudio ? `Audio message (${recordingTime}s)` : message,
      timestamp: new Date().toISOString(),
      isAudio,
      status: isOffline ? 'pending' : 'sent'
    };

    setMessages(prev => [...prev, newMessage]);
    if (!isAudio) setMessage('');
    if (isRecording) setIsRecording(false);

    if (isOffline) return;

    // Mock response
    setTimeout(() => {
      let replyText = `Thanks for messaging. A human team member will reply shortly.`;
      
      if (activeChat === 'nurse') {
        replyText = "Hello, this is the on-duty nurse. I've received your message and will review your query shortly.";
      } else if (activeChat === 'doctor') {
        replyText = "This is the on-duty doctor. Thank you for reaching out. I will get back to you as soon as I finish my current consultation.";
      } else if (activeChat === 'peer') {
        replyText = "I hear you. Remember, we're all in this together. Feel free to share more.";
      }

      const reply: Message = {
        id: (Date.now() + 1).toString(),
        senderId: activeChat,
        receiverId: user.id,
        text: replyText,
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, reply]);
    }, 1000);
  };

  const getChatHeader = () => {
    switch (activeChat) {
      case 'nurse': return 'On-duty Nurse';
      case 'doctor': return 'On-duty Doctor';
      case 'counsellor': return 'Adherence Counsellor';
      case 'peer': return 'Peer Navigator';
      default: return 'Support Team';
    }
  };

  return (
    <AppLayout>
      <div className="flex flex-col space-y-4 pb-4">
        <div className="pt-4">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Support</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Connect with our clinical team or peer navigators.</p>
        </div>

        {/* Chat Switcher */}
        <div className="flex p-1 bg-slate-200 dark:bg-slate-800 rounded-xl transition-colors duration-300">
          <div className="flex-1 relative">
            <select 
              value={activeChat === 'peer' ? 'nurse' : activeChat}
              onChange={(e) => setActiveChat(e.target.value as any)}
              className={cn(
                "w-full py-2 text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2 appearance-none text-center outline-none",
                activeChat !== 'peer' ? "bg-white dark:bg-slate-700 text-brand-600 dark:text-brand-400 shadow-sm" : "bg-transparent text-slate-500 dark:text-slate-400"
              )}
            >
              {supportTeam.map(member => (
                <option key={member.id} value={member.id} className="dark:bg-slate-800">{member.label}</option>
              ))}
            </select>
          </div>
          <button 
            onClick={() => setActiveChat('peer')}
            className={cn(
              "flex-1 py-2 text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2",
              activeChat === 'peer' ? "bg-white dark:bg-slate-700 text-brand-600 dark:text-brand-400 shadow-sm" : "text-slate-500 dark:text-slate-400"
            )}
          >
            <MessageCircle className="w-4 h-4" />
            Peer Navigator
          </button>
        </div>

        {activeChat === 'peer' && !user.peerNavigatorId && (
          <div className="bg-brand-50 dark:bg-brand-900/20 p-6 rounded-3xl border border-brand-100 dark:border-brand-800/50 space-y-4">
            <h3 className="font-bold text-brand-900 dark:text-brand-100">Select a Peer Navigator</h3>
            <p className="text-sm text-brand-800 dark:text-brand-200/80">Choose a navigator closest to your location for better support.</p>
            <div className="space-y-3">
              {peerNavigators.map(pn => (
                <button 
                  key={pn.id}
                  className="w-full flex items-center justify-between p-4 bg-white dark:bg-slate-900 rounded-2xl border border-brand-200 dark:border-slate-800 active:scale-[0.98] transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-brand-100 dark:bg-brand-900/40 rounded-full flex items-center justify-center text-brand-600 dark:text-brand-400">
                      <UserIcon className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-slate-800 dark:text-slate-100">{pn.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {pn.location}
                      </p>
                    </div>
                  </div>
                  <div className="btn-primary py-1 px-3 text-xs">Select</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Chat Area */}
        <div className="flex flex-col bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-50 flex items-center gap-3 bg-slate-50/50">
            <div className="w-10 h-10 bg-brand-600 rounded-full flex items-center justify-center text-white">
              {activeChat === 'nurse' ? <Shield className="w-5 h-5" /> : activeChat === 'ziza' ? <MessageCircle className="w-5 h-5" /> : <UserIcon className="w-5 h-5" />}
            </div>
            <div>
              <p className="font-bold text-slate-800">{getChatHeader()}</p>
              <p className="text-[10px] text-green-600 font-bold uppercase tracking-widest">Online</p>
            </div>
          </div>

          <div className="max-h-[400px] overflow-y-auto p-4 space-y-4">
            {messages.filter(m => m.senderId === activeChat || m.receiverId === activeChat).map((m) => (
              <div 
                key={m.id}
                className={cn(
                  "max-w-[80%] p-3 rounded-2xl text-sm",
                  m.senderId === user.id 
                    ? "ml-auto bg-brand-600 text-white rounded-tr-none" 
                    : "mr-auto bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-tl-none",
                  m.status === 'pending' && "opacity-70"
                )}
              >
                {m.isAudio ? (
                  <div className="flex items-center gap-3 w-40">
                    <button className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center shrink-0">
                      <Play className="w-4 h-4 fill-current ml-1" />
                    </button>
                    <div className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden">
                      <div className="h-full bg-white w-0" />
                    </div>
                  </div>
                ) : (
                  m.text
                )}
                <div className="flex justify-end items-center gap-1 mt-1">
                  {m.status === 'pending' && <WifiOff className="w-3 h-3 text-white/70" />}
                  <p className={cn("text-[8px] opacity-60", m.senderId === user.id ? "text-right" : "text-left")}>
                    {new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-b-3xl">
            {isRecording ? (
              <div className="flex items-center gap-3 bg-red-50 dark:bg-red-900/20 text-red-600 rounded-xl px-4 py-2 border border-red-100 dark:border-red-900/50">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                <span className="flex-1 font-mono font-bold">0:{recordingTime.toString().padStart(2, '0')}</span>
                <button 
                  onClick={() => setIsRecording(false)} 
                  className="p-2 text-slate-500 hover:text-slate-700"
                >
                  <Square className="w-5 h-5 fill-current" />
                </button>
                <button 
                  onClick={() => handleSendMessage(undefined, true)} 
                  className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm"
                >
                  Send
                </button>
              </div>
            ) : (
              <form onSubmit={(e) => handleSendMessage(e)} className="flex gap-2">
                <button 
                  type="button"
                  onClick={() => setIsRecording(true)}
                  className="p-2 text-slate-400 hover:text-brand-600 transition-colors"
                >
                  <Mic className="w-6 h-6" />
                </button>
                <input 
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-brand-500"
                />
                <button type="submit" className="bg-brand-600 text-white p-2 rounded-xl active:scale-90 transition-transform disabled:opacity-50" disabled={!message.trim()}>
                  <Send className="w-6 h-6" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
