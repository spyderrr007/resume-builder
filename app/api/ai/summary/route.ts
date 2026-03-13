import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { generateText } from '@/lib/ai/gemini';

export async function POST(request: Request) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = (await request.json()) as {
    name: string;
    targetRole: string;
    experience: string[];
    skills: string[];
  };

  const prompt = `You are a professional resume writer. Write a compelling professional summary for a resume.

Candidate details:
- Name: ${body.name}
- Target Role: ${body.targetRole}
- Experience: ${body.experience.join(', ')}
- Key Skills: ${body.skills.join(', ')}

Requirements:
- Write in first person
- Be specific and achievement-focused
- Avoid cliches like hard-working or team player
- Between 60-80 words
- Return ONLY the summary text, no labels or explanation`;

  const summary = await generateText(prompt);
  return NextResponse.json({ summary });
}
