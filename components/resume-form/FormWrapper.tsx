'use client';

import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Resume, ResumeData, TemplateId, defaultResumeData } from '@/types/resume';
import { useResume } from '@/hooks/useResume';
import { useAI } from '@/hooks/useAI';
import { TabsList } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import PersonalSection from '@/components/resume-form/PersonalSection';
import ExperienceSection from '@/components/resume-form/ExperienceSection';
import EducationSection from '@/components/resume-form/EducationSection';
import SkillsSection from '@/components/resume-form/SkillsSection';
import ProjectsSection from '@/components/resume-form/ProjectsSection';
import SaveIndicator from '@/components/SaveIndicator';
import Classic from '@/components/templates/Classic';
import Modern from '@/components/templates/Modern';
import Executive from '@/components/templates/Executive';
import PreviewModal from '@/components/PreviewModal';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { toast } from 'sonner';
import { Input } from '@/components/ui/input';

function templateComponent(templateId: TemplateId, data: ResumeData) {
  if (templateId === 'modern') return <Modern data={data} />;
  if (templateId === 'executive') return <Executive data={data} />;
  return <Classic data={data} />;
}

export default function FormWrapper({ initialResume }: { initialResume: Resume }) {
  const [activeTab, setActiveTab] = useState('personal');
  const [previewOpen, setPreviewOpen] = useState(false);
  const [templateOpen, setTemplateOpen] = useState(false);
  const [mobilePreview, setMobilePreview] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(initialResume.updated_at ?? null);

  const { loading, generateSummary, improveExperience } = useAI();
  const {
    currentResume,
    setCurrentResume,
    updateTitle,
    updateResumeData,
    updateTemplate,
    saveResume,
    isDirty,
    saveStatus,
    unlockedTemplates,
    setUnlockedTemplates,
  } = useResume();

  const form = useForm<ResumeData>({
    defaultValues: initialResume.data ?? defaultResumeData,
  });

  useEffect(() => {
    setCurrentResume(initialResume);
  }, [initialResume, setCurrentResume]);

  useEffect(() => {
    const sub = form.watch((value) => {
      updateResumeData(value as Partial<ResumeData>);
    });
    return () => sub.unsubscribe();
  }, [form, updateResumeData]);

  useEffect(() => {
    if (!isDirty) return;
    const timeout = setTimeout(() => {
      void saveResume().then((updated) => {
        if (updated?.updated_at) {
          setLastSavedAt(updated.updated_at);
        }
      });
    }, 1500);
    return () => clearTimeout(timeout);
  }, [isDirty, saveResume]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (isDirty) {
        void saveResume().then((updated) => {
          if (updated?.updated_at) {
            setLastSavedAt(updated.updated_at);
          }
        });
      }
    }, 30000);
    return () => clearInterval(interval);
  }, [isDirty, saveResume]);

  useEffect(() => {
    const beforeUnload = (event: BeforeUnloadEvent) => {
      if (isDirty) {
        event.preventDefault();
        event.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', beforeUnload);
    return () => window.removeEventListener('beforeunload', beforeUnload);
  }, [isDirty]);

  useEffect(() => {
    void (async () => {
      const res = await fetch('/api/templates/access');
      if (!res.ok) return;
      const data = (await res.json()) as { unlockedTemplates: string[] };
      setUnlockedTemplates(data.unlockedTemplates);
    })();
  }, [setUnlockedTemplates]);

  const resume = currentResume ?? initialResume;
  const data = form.watch();

  const tabs = useMemo(() => ['personal', 'experience', 'education', 'skills', 'projects'], []);

  const lastSavedLabel = useMemo(() => {
    if (!lastSavedAt) return 'Not saved yet';
    return `Last saved ${new Date(lastSavedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}`;
  }, [lastSavedAt]);

  async function onGenerateSummary() {
    try {
      const values = form.getValues();
      const generated = await generateSummary({
        name: values.personal.name,
        targetRole: values.experience[0]?.role || 'Professional',
        experience: values.experience.map((x) => `${x.role} at ${x.company}`),
        skills: values.skills,
      });
      form.setValue('personal.summary', generated, { shouldDirty: true });
      toast.success('Summary generated');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to generate summary';
      toast.error(message);
    }
  }

  async function onImproveExperience(index: number) {
    try {
      const values = form.getValues();
      const item = values.experience[index];
      if (!item) return;
      const improved = await improveExperience({
        role: item.role,
        company: item.company,
        description: item.description,
      });
      form.setValue(`experience.${index}.description`, improved, { shouldDirty: true });
      toast.success('Experience improved');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to improve experience';
      toast.error(message);
    }
  }

  async function downloadPdf() {
    const res = await fetch('/api/pdf', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        resumeData: data,
        templateId: resume.template_id,
        title: resume.title,
      }),
    });
    if (!res.ok) {
      toast.error('Failed to generate PDF');
      return;
    }
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${resume.title || 'resume'}.pdf`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  async function onManualSave() {
    const updated = await saveResume();
    if (updated?.updated_at) {
      setLastSavedAt(updated.updated_at);
    }
  }

  return (
    <div className="animate-fade-in-up space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-white/5 bg-background/50 p-4 backdrop-blur-xl shadow-sm">
        <div className="flex flex-1 items-center gap-2">
          <Input
            value={resume.title || ''}
            onChange={(e) => updateTitle(e.target.value)}
            placeholder="Resume title"
            className="h-10 w-full sm:w-[240px] md:w-[320px] rounded-xl border-dashed bg-transparent text-base font-semibold transition-colors focus:border-solid focus:bg-background"
          />
          <div className="shrink-0"><SaveIndicator status={saveStatus} /></div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" className="flex-1 sm:flex-none rounded-xl border-white/10 bg-background/50 hover:bg-background" onClick={() => void saveResume()}>
            Save
          </Button>
          <Button variant="outline" size="sm" className="flex-1 sm:flex-none rounded-xl border-white/10 bg-background/50 hover:bg-background" onClick={() => setTemplateOpen(true)}>
            Template
          </Button>
          <Button size="sm" className="flex-1 sm:flex-none rounded-xl shadow-lg shadow-violet-500/20" onClick={() => void downloadPdf()}>Download PDF</Button>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="glass-card space-y-4 rounded-3xl border-white/5 p-6 shadow-xl">
          <TabsList tabs={tabs} value={activeTab} onChange={setActiveTab} />
          <div className="mt-6">
            {activeTab === 'personal' ? <PersonalSection form={form} onGenerateSummary={onGenerateSummary} aiLoading={loading} /> : null}
            {activeTab === 'experience' ? <ExperienceSection form={form} onImprove={onImproveExperience} aiLoading={loading} /> : null}
            {activeTab === 'education' ? <EducationSection form={form} /> : null}
            {activeTab === 'skills' ? <SkillsSection form={form} /> : null}
            {activeTab === 'projects' ? <ProjectsSection form={form} /> : null}
          </div>
        </div>

        <div className="hidden xl:block">
          <div className="mb-4 flex justify-end">
            <Button variant="outline" className="rounded-full shadow-sm shadow-black/5 dark:bg-white/10 dark:text-white hover:bg-white/20" onClick={() => setPreviewOpen(true)}>
              Full Screen Preview
            </Button>
          </div>
          <div className="relative flex h-[75vh] items-start justify-center overflow-auto rounded-3xl border border-black/10 bg-[#0f111a] p-4 shadow-inner dark:border-white/5 mx-auto">
            <div className="mx-auto w-[210mm] max-w-full origin-top scale-[0.5] sm:scale-[0.55] 2xl:scale-[0.7] bg-white text-black shadow-2xl transition-transform">
              {templateComponent(resume.template_id, data)}
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 xl:hidden">
        <Button 
          className="rounded-full shadow-2xl shadow-violet-500/20 glass-card bg-background/80 hover:bg-background/90 font-semibold px-8 h-12 border-violet-500/20" 
          onClick={() => setMobilePreview((prev) => !prev)}
        >
          {mobilePreview ? 'Hide Preview' : 'Show Live Preview'}
        </Button>
      </div>

      {mobilePreview ? (
        <div className="fixed inset-0 z-40 flex flex-col items-center justify-start overflow-auto bg-background/80 backdrop-blur-sm xl:hidden pt-24 pb-24">
          <div className="w-[210mm] max-w-[95vw] origin-top scale-[0.35] sm:scale-[0.55] bg-white text-black shadow-2xl transition-transform border border-black/10">
            {templateComponent(resume.template_id, data)}
          </div>
        </div>
      ) : null}

      <PreviewModal open={previewOpen} onClose={() => setPreviewOpen(false)} templateId={resume.template_id} data={data} />

      <Dialog open={templateOpen} onOpenChange={setTemplateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Select Template</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-3 gap-2">
            {(['classic', 'modern', 'executive'] as TemplateId[]).map((templateId) => {
              const locked = templateId === 'executive' && !unlockedTemplates.includes('executive');
              return (
                <Button
                  key={templateId}
                  variant={resume.template_id === templateId ? 'default' : 'outline'}
                  disabled={locked}
                  onClick={() => {
                    updateTemplate(templateId);
                    setTemplateOpen(false);
                  }}
                >
                  {templateId}
                </Button>
              );
            })}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
