import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { ResumeData, TemplateId } from '@/types/resume';
import { generatePDF } from '@/lib/pdf/generator';
import { generateClassicHTML } from '@/lib/pdf-templates/classic';
import { generateModernHTML } from '@/lib/pdf-templates/modern';
import { generateExecutiveHTML } from '@/lib/pdf-templates/executive';

export const runtime = 'nodejs';

function htmlByTemplate(data: ResumeData, templateId: TemplateId): string {
  if (templateId === 'modern') return generateModernHTML(data);
  if (templateId === 'executive') return generateExecutiveHTML(data);
  return generateClassicHTML(data);
}

export async function POST(request: Request) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = (await request.json()) as { resumeData: ResumeData; templateId: TemplateId; title: string };

  const html = htmlByTemplate(body.resumeData, body.templateId);
  const buffer = await generatePDF(html);

  return new NextResponse(new Uint8Array(buffer), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${body.title || 'resume'}.pdf"`,
    },
  });
}
