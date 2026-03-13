import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { Resume, TemplateId } from '@/types/resume';

interface Params {
  params: { id: string };
}

export async function GET(_: Request, { params }: Params) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { data, error } = await supabase
    .from('resumes')
    .select('*')
    .eq('id', params.id)
    .eq('user_id', user.id)
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 404 });
  return NextResponse.json(data);
}

export async function PUT(request: Request, { params }: Params) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = (await request.json()) as Partial<Pick<Resume, 'title' | 'template_id' | 'data'>>;

  const updatePayload: {
    title?: string;
    template_id?: TemplateId;
    data?: Resume['data'];
  } = {};

  if (body.title !== undefined) updatePayload.title = body.title;
  if (body.template_id !== undefined) updatePayload.template_id = body.template_id;
  if (body.data !== undefined) updatePayload.data = body.data;

  const { data, error } = await supabase
    .from('resumes')
    .update(updatePayload)
    .eq('id', params.id)
    .eq('user_id', user.id)
    .select('*')
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json(data);
}

export async function DELETE(_: Request, { params }: Params) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { error } = await supabase.from('resumes').delete().eq('id', params.id).eq('user_id', user.id);

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ success: true });
}
