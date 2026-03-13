'use client';

import { useResumeStore } from '@/store/resumeStore';
import { Resume, ResumeData, TemplateId } from '@/types/resume';

export function useResume() {
  const {
    currentResume,
    isDirty,
    saveStatus,
    unlockedTemplates,
    setCurrentResume,
    updateTitle,
    updateResumeData,
    updateTemplate,
    setSaveStatus,
    setUnlockedTemplates,
  } = useResumeStore();

  async function saveResume(): Promise<Resume | null> {
    if (!currentResume) return null;
    try {
      setSaveStatus('saving');
      const res = await fetch(`/api/resume/${currentResume.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: currentResume.title,
          template_id: currentResume.template_id,
          data: currentResume.data,
        }),
      });
      if (!res.ok) throw new Error('Save failed');
      const updated = (await res.json()) as Resume;
      setCurrentResume(updated);
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 1200);
      return updated;
    } catch {
      setSaveStatus('error');
      return null;
    }
  }

  return {
    currentResume,
    isDirty,
    saveStatus,
    unlockedTemplates,
    setCurrentResume,
    updateTitle: (title: string) => updateTitle(title),
    updateResumeData: (data: Partial<ResumeData>) => updateResumeData(data),
    updateTemplate: (templateId: TemplateId) => updateTemplate(templateId),
    saveResume,
    setUnlockedTemplates,
  };
}
