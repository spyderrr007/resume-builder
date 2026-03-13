'use client';

import { Controller, UseFormReturn } from 'react-hook-form';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import AIAssistButton from '@/components/AIAssistButton';
import { ResumeData } from '@/types/resume';

export default function PersonalSection({
  form,
  onGenerateSummary,
  aiLoading,
}: {
  form: UseFormReturn<ResumeData>;
  onGenerateSummary: () => void;
  aiLoading: boolean;
}) {
  const summary = form.watch('personal.summary') || '';

  return (
    <div className="space-y-4">
      <div>
        <Label>Full Name*</Label>
        <Controller name="personal.name" control={form.control} render={({ field }) => <Input {...field} />} />
      </div>
      <div>
        <Label>Email*</Label>
        <Controller name="personal.email" control={form.control} render={({ field }) => <Input type="email" {...field} />} />
      </div>
      <div>
        <Label>Phone*</Label>
        <Controller name="personal.phone" control={form.control} render={({ field }) => <Input {...field} />} />
      </div>
      <div>
        <Label>Location*</Label>
        <Controller name="personal.location" control={form.control} render={({ field }) => <Input {...field} />} />
      </div>
      <div>
        <Label>LinkedIn</Label>
        <Controller name="personal.linkedin" control={form.control} render={({ field }) => <Input {...field} />} />
      </div>
      <div>
        <Label>Portfolio</Label>
        <Controller name="personal.portfolio" control={form.control} render={({ field }) => <Input {...field} />} />
      </div>
      <div>
        <div className="mb-1 flex items-center justify-between">
          <Label>Professional Summary</Label>
          <AIAssistButton onClick={onGenerateSummary} disabled={aiLoading} />
        </div>
        <Controller name="personal.summary" control={form.control} render={({ field }) => <Textarea rows={4} maxLength={500} {...field} />} />
        <p className="mt-1 text-right text-xs text-muted-foreground">{summary.length}/500</p>
      </div>
    </div>
  );
}
