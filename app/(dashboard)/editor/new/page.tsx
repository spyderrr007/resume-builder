import { createClient } from '@/lib/supabase/server';
import { defaultResumeData } from '@/types/resume';
import { redirect } from 'next/navigation';

export default async function NewEditorPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const { data, error } = await supabase
    .from('resumes')
    .insert({
      user_id: user.id,
      title: 'Untitled Resume',
      template_id: 'classic',
      data: defaultResumeData,
    })
    .select('id')
    .single();

  if (error || !data) {
    redirect('/dashboard');
  }

  redirect(`/editor/${data.id}`);
}
