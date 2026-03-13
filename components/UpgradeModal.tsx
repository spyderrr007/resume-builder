'use client';

import { useState } from 'react';
import { Lock, Loader2 } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUnlock: () => void;
}

export default function UpgradeModal({ isOpen, onClose, onUnlock }: UpgradeModalProps) {
  const [loading, setLoading] = useState(false);

  const unlock = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    const res = await fetch('/api/templates/unlock', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ templateId: 'executive' }),
    });
    setLoading(false);

    if (!res.ok) {
      toast.error('Unable to unlock template');
      return;
    }

    toast.success('Executive template unlocked!');
    onUnlock();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Lock className="h-5 w-5 text-indigo-500" /> Unlock Executive Template
          </DialogTitle>
          <DialogDescription>Upgrade for premium visual hierarchy, modern gradient header, and executive layout polish.</DialogDescription>
        </DialogHeader>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          <li>Premium executive design</li>
          <li>Enhanced section styling</li>
          <li>High-impact recruiter-ready format</li>
        </ul>
        <p className="mt-4 text-center text-2xl font-bold text-indigo-500">₹299 one-time</p>
        <Button className="mt-4 w-full" onClick={unlock} disabled={loading}>
          {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
          Upgrade Now
        </Button>
        <button type="button" className="mt-2 w-full text-center text-sm text-muted-foreground" onClick={onClose}>
          Maybe later
        </button>
      </DialogContent>
    </Dialog>
  );
}
