'use client';

import { Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AIAssistButton({ onClick, disabled }: { onClick: () => void; disabled?: boolean }) {
  return (
    <Button 
      type="button" 
      size="sm" 
      onClick={onClick} 
      disabled={disabled}
      className="relative overflow-hidden bg-white text-violet-700 shadow-sm transition-all hover:bg-slate-50 hover:shadow-md dark:bg-slate-900 dark:text-violet-300 dark:hover:bg-slate-800 border border-violet-200 dark:border-violet-800"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-violet-500/10 to-indigo-500/10 opacity-0 transition-opacity duration-300 hover:opacity-100" />
      <Sparkles className="mr-1.5 h-4 w-4 text-violet-500 dark:text-violet-400" /> 
      <span className="relative z-10 font-medium tracking-wide">AI Assist</span>
    </Button>
  );
}
