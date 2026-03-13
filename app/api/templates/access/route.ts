import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { data, error } = await supabase
    .from('user_template_access')
    .select('template_id')
    .eq('user_id', user.id);

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });

  const unlockedTemplates = ['classic', 'modern', ...(data?.map((x) => x.template_id) ?? [])];
  return NextResponse.json({ unlockedTemplates: Array.from(new Set(unlockedTemplates)) });
}
