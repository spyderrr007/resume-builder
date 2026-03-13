'use client';

import { ResumeData, TemplateId } from '@/types/resume';
import Classic from '@/components/templates/Classic';
import Modern from '@/components/templates/Modern';
import Executive from '@/components/templates/Executive';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

function renderTemplate(templateId: TemplateId, data: ResumeData) {
  if (templateId === 'modern') return <Modern data={data} />;
  if (templateId === 'executive') return <Executive data={data} />;
  return <Classic data={data} />;
}

export default function PreviewModal({
  open,
  onClose,
  templateId,
  data,
}: {
  open: boolean;
  onClose: () => void;
  templateId: TemplateId;
  data: ResumeData;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center bg-black/60 backdrop-blur-sm" onClick={onClose}>
      {/* Close button */}
      <div className="sticky top-4 z-10 flex w-full max-w-4xl justify-end px-4 pt-4">
        <Button
          variant="outline"
          size="sm"
          className="rounded-full bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-md"
          onClick={onClose}
        >
          <X className="h-4 w-4 mr-1" /> Close
        </Button>
      </div>

      {/* Resume container */}
      <div className="flex-1 overflow-auto w-full flex justify-center pb-12 pt-4" onClick={(e) => e.stopPropagation()}>
        <div
          className="bg-white text-black shadow-2xl border border-black/10 h-fit"
          style={{ width: '210mm', zoom: 0.55 }}
        >
          {renderTemplate(templateId, data)}
        </div>
      </div>
    </div>
  );
}
