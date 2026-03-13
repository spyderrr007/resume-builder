import { createClient } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';
import { Resume } from '@/types/resume';
import FormWrapper from '@/components/resume-form/FormWrapper';

export default async function EditorPage({ params }: { params: { id: string } }) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    notFound();
  }

  const { data, error } = await supabase
    .from('resumes')
    .select('*')
    .eq('id', params.id)
    .eq('user_id', user.id)
    .single();

  if (error || !data) {
    notFound();
  }

  return <FormWrapper initialResume={data as Resume} />;
}
