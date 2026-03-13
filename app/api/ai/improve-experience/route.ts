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
    role: string;
    company: string;
    description: string;
  };

  const prompt = `You are a professional resume writer. Improve this job experience description.

Role: ${body.role} at ${body.company}
Current: ${body.description}

Requirements:
- Start each bullet with a strong action verb (Led, Built, Increased, Optimized, Delivered)
- Add quantifiable results (use realistic placeholder numbers if none given)
- 3-4 bullet points maximum
- Each bullet starts with •
- Return ONLY the improved description, no explanation`;

  const improved = await generateText(prompt);
  return NextResponse.json({ improved });
}
