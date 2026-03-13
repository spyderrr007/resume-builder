'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { defaultResumeData, TemplateConfig, TemplateId } from '@/types/resume';
import TemplateCard from '@/components/TemplateCard';
import Classic from '@/components/templates/Classic';
import Modern from '@/components/templates/Modern';
import Executive from '@/components/templates/Executive';
import UpgradeModal from '@/components/UpgradeModal';
import { toast } from 'sonner';

const templates: TemplateConfig[] = [
  {
    id: 'classic',
    name: 'Classic',
    description: 'Traditional single-column resume layout',
    isPaid: false,
    previewImage: '',
  },
  {
    id: 'modern',
    name: 'Modern',
    description: 'Professional two-column layout with accent color',
    isPaid: false,
    previewImage: '',
  },
  {
    id: 'executive',
    name: 'Executive',
    description: 'Premium style for leadership and senior roles',
    isPaid: true,
    previewImage: '',
  },
];

export default function TemplatesClient({ unlockedTemplates }: { unlockedTemplates: string[] }) {
  const [open, setOpen] = useState(false);
  const [unlocked, setUnlocked] = useState<string[]>(unlockedTemplates);
  const router = useRouter();

  const sample = useMemo(() => ({
    ...defaultResumeData,
    personal: {
      ...defaultResumeData.personal,
      name: 'Alex Johnson',
      email: 'alex@email.com',
      phone: '+91 9999999999',
      location: 'Bengaluru',
      summary: 'Product-focused engineer with strong ownership and execution skills.',
    },
    experience: [
      {
        id: '1',
        company: 'Acme Corp',
        role: 'Frontend Developer',
        startDate: 'Jan 2022',
        endDate: '',
        current: true,
        description: 'Built scalable web interfaces and improved loading performance.',
      },
    ],
    skills: ['React.js', 'TypeScript', 'Next.js', 'Communication'],
  }), []);

  async function handleTemplate(templateId: TemplateId) {
    if (templateId === 'executive' && !unlocked.includes('executive')) {
      setOpen(true);
      return;
    }

    const res = await fetch('/api/resume', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ template_id: templateId }),
    });

    if (!res.ok) {
      toast.error('Unable to create resume');
      return;
    }

    const created = (await res.json()) as { id: string };
    router.push(`/editor/${created.id}`);
  }

  async function refreshAccess() {
    const res = await fetch('/api/templates/access');
    if (!res.ok) return;
    const data = (await res.json()) as { unlockedTemplates: string[] };
    setUnlocked(data.unlockedTemplates);
  }

  function previewById(id: TemplateId) {
    if (id === 'modern') return <Modern data={sample} />;
    if (id === 'executive') return <Executive data={sample} />;
    return <Classic data={sample} />;
  }

  return (
    <div className="space-y-8">
      <div className="animate-fade-in-up text-center sm:text-left">
        <h1 className="text-3xl font-black tracking-tight text-gradient md:text-4xl">Template Gallery</h1>
        <p className="mt-2 text-muted-foreground">Select a baseline structure for your next perfect resume.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {templates.map((template, index) => (
          <div key={template.id} className="animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
            <TemplateCard
              name={template.name}
              description={template.description}
              isPaid={template.isPaid}
              locked={template.id === 'executive' && !unlocked.includes('executive')}
              preview={previewById(template.id)}
              onUse={() => {
                void handleTemplate(template.id);
              }}
            />
          </div>
        ))}
      </div>
      <UpgradeModal
        isOpen={open}
        onClose={() => setOpen(false)}
        onUnlock={() => {
          void refreshAccess();
        }}
      />
    </div>
  );
}
