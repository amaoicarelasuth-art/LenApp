import React from 'react';
import { Shield } from 'lucide-react';
import { cn } from '../lib/utils';

interface AppIconProps {
  type: 'default' | 'circle' | 'square' | 'abstract';
  className?: string;
  iconClassName?: string;
}

export default function AppIcon({ type, className, iconClassName }: AppIconProps) {
  const styles = {
    default: "bg-brand-600 rounded-3xl shadow-lg shadow-brand-200",
    circle: "bg-slate-400 rounded-full",
    square: "bg-slate-800 rounded-xl",
    abstract: "bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl rotate-12",
  };

  return (
    <div className={cn(
      "flex items-center justify-center transition-all duration-500 overflow-hidden",
      styles[type] || styles.default,
      className
    )}>
      {type === 'default' ? (
        <Shield className={cn("text-white", iconClassName || "w-10 h-10")} />
      ) : (
        // For discreet mode, we don't show the shield or we show a very subtle one
        <div className={cn("w-full h-full", type === 'abstract' ? "opacity-20 bg-white/20" : "")} />
      )}
    </div>
  );
}
