import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { Button } from '@/components/ui/button';
import ResumeGrid from '@/components/ResumeGrid';
import { Resume } from '@/types/resume';

export default async function DashboardPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  const { data } = await supabase
    .from('resumes')
    .select('*')
    .eq('user_id', user.id)
    .order('updated_at', { ascending: false });

  const resumes = (data ?? []) as Resume[];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Your Resumes</h1>
        <Link href="/editor/new">
          <Button>New Resume</Button>
        </Link>
      </div>
      <ResumeGrid initialResumes={resumes} />
    </div>
  );
}
