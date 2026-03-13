import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { generateText } from '@/lib/ai/gemini';

export async function POST(request: Request) {
  try {
    const supabase = createClient();
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = (await request.json()) as {
      targetRole?: string;
      existingSkills?: string[];
    };

    const targetRole = (body.targetRole || '').trim();
    const existingSkills = Array.isArray(body.existingSkills) ? body.existingSkills : [];

    if (!targetRole) {
      return NextResponse.json({ error: 'targetRole is required' }, { status: 400 });
    }

    const prompt = `Suggest 12 relevant skills for a ${targetRole} resume.
Existing skills to exclude: ${existingSkills.join(', ')}

Requirements:
- No duplicates with existing skills
- Mix of technical and professional skills
- Be specific (e.g. React.js not frontend frameworks)
- Return ONLY a valid JSON array of strings
- Example: ["Skill 1", "Skill 2"]`;

    const raw = await generateText(prompt);
    let skills: string[] = [];

    try {
      const cleaned = raw.replace(/```(json)?/g, '').trim();
      const parsed = JSON.parse(cleaned) as unknown;
      if (Array.isArray(parsed) && parsed.every((x) => typeof x === 'string')) {
        skills = parsed;
      }
    } catch {
      skills = raw
        .split(',')
        .map((x) => x.trim().replace(/[\[\]"]+/g, ''))
        .filter(Boolean)
        .slice(0, 12);
    }

    if (!skills.length) {
      return NextResponse.json({ error: 'AI returned no skills. Try again.' }, { status: 502 });
    }

    return NextResponse.json({ skills });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to suggest skills';
    console.error('POST /api/ai/suggest-skills failed:', error);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
