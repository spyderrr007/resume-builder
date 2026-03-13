'use client';

import { createClient } from '@/lib/supabase/client';
import { useResumeStore } from '@/store/resumeStore';

export function useAuth() {
  const resetStore = useResumeStore((s) => s.resetStore);

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    resetStore();
  }

  return {
    signOut,
  };
}
