import { createClient } from '@/lib/supabase/server';
import TemplatesClient from '@/components/TemplatesClient';

export default async function TemplatesPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data } = await supabase
    .from('user_template_access')
    .select('template_id')
    .eq('user_id', user.id);

  const unlockedTemplates = ['classic', 'modern', ...(data?.map((x) => x.template_id) ?? [])];

  return <TemplatesClient unlockedTemplates={Array.from(new Set(unlockedTemplates))} />;
}
