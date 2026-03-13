'use client';

import { useState } from 'react';

export function useAI() {
  const [loading, setLoading] = useState(false);

  async function readErrorMessage(res: Response, fallback: string): Promise<string> {
    try {
      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const body = (await res.json()) as { error?: string; message?: string };
        return body.error || body.message || fallback;
      }
      const text = await res.text();
      return text || fallback;
    } catch {
      return fallback;
    }
  }

  async function generateSummary(payload: {
    name: string;
    targetRole: string;
    experience: string[];
    skills: string[];
  }): Promise<string> {
    setLoading(true);
    try {
      const res = await fetch('/api/ai/summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const message = await readErrorMessage(res, 'Failed to generate summary');
        throw new Error(message);
      }
      const data = (await res.json()) as { summary: string };
      return data.summary;
    } finally {
      setLoading(false);
    }
  }

  async function improveExperience(payload: {
    role: string;
    company: string;
    description: string;
  }): Promise<string> {
    setLoading(true);
    try {
      const res = await fetch('/api/ai/improve-experience', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const message = await readErrorMessage(res, 'Failed to improve experience');
        throw new Error(message);
      }
      const data = (await res.json()) as { improved: string };
      return data.improved;
    } finally {
      setLoading(false);
    }
  }

  async function suggestSkills(payload: {
    targetRole: string;
    existingSkills: string[];
  }): Promise<string[]> {
    setLoading(true);
    try {
      const res = await fetch('/api/ai/suggest-skills', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const message = await readErrorMessage(res, 'Failed to suggest skills');
        throw new Error(message);
      }
      const data = (await res.json()) as { skills: string[] };
      return data.skills;
    } finally {
      setLoading(false);
    }
  }

  return { loading, generateSummary, improveExperience, suggestSkills };
}
