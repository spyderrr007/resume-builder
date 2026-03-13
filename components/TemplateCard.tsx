import { Lock, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ReactNode } from 'react';

export default function TemplateCard({
  name,
  description,
  isPaid,
  locked,
  preview,
  onUse,
}: {
  name: string;
  description: string;
  isPaid: boolean;
  locked: boolean;
  preview: ReactNode;
  onUse: () => void;
}) {
  return (
    <div className="glass-card group overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-violet-500/10">
      <div className="p-6 pb-0">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold tracking-tight">{name}</h3>
          <Badge className={isPaid ? 'bg-fuchsia-500/20 text-fuchsia-600 hover:bg-fuchsia-500/30 dark:bg-fuchsia-500/20 dark:text-fuchsia-300' : 'bg-green-500/20 text-green-700 hover:bg-green-500/30 dark:text-green-300'}>
            {isPaid ? <><Lock className="mr-1 h-3 w-3" /> Premium</> : 'Free'}
          </Badge>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">{description}</p>
      </div>
      <div className="p-6">
        <div className="relative mb-6 h-[339px] w-[240px] overflow-hidden rounded-xl border border-black/5 bg-background shadow-inner dark:border-white/10 mx-auto">
          <div style={{ transform: 'scale(0.302)', transformOrigin: 'top left', width: '794px', height: '1123px' }}>
            {preview}
          </div>
          {locked ? (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-background/60 backdrop-blur-[2px]">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-black/80 text-white shadow-2xl backdrop-blur-md dark:bg-white/10">
                <Lock className="h-6 w-6" />
              </div>
            </div>
          ) : null}
        </div>
        <Button 
          className="w-full h-12 rounded-xl text-base shadow-lg transition-all" 
          variant={locked ? "outline" : "default"}
          onClick={onUse}
        >
          {locked ? 'Unlock Template' : 'Use This Template'}
        </Button>
      </div>
    </div>
  );
}
