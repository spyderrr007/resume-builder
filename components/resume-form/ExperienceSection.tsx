'use client';

import { Controller, UseFormReturn, useFieldArray } from 'react-hook-form';
import { Trash2 } from 'lucide-react';
import { ResumeData } from '@/types/resume';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import AIAssistButton from '@/components/AIAssistButton';
import { months, yearOptions } from '@/lib/utils';

function parseMonthYear(value: string): { month: string; year: string } {
  const trimmed = value.trim();
  if (!trimmed) return { month: '', year: '' };

  const [first, ...rest] = trimmed.split(' ');
  if (months.includes(first)) {
    return { month: first, year: rest.join(' ') };
  }

  return { month: '', year: trimmed };
}

function composeMonthYear(month: string, year: string): string {
  const m = month.trim();
  const y = year.trim();
  if (!m && !y) return '';
  return [m, y].filter(Boolean).join(' ');
}

export default function ExperienceSection({
  form,
  onImprove,
  aiLoading,
}: {
  form: UseFormReturn<ResumeData>;
  onImprove: (index: number) => void;
  aiLoading: boolean;
}) {
  const { fields, append, remove } = useFieldArray({ control: form.control, name: 'experience' });
  const years = yearOptions();

  return (
    <div className="space-y-4">
      <Button
        type="button"
        onClick={() =>
          append({
            id: crypto.randomUUID(),
            company: '',
            role: '',
            startDate: '',
            endDate: '',
            current: false,
            description: '',
          })
        }
      >
        Add Experience
      </Button>

      {fields.map((field, index) => {
        const current = form.watch(`experience.${index}.current`);
        const startDate = form.watch(`experience.${index}.startDate`) || '';
        const endDate = form.watch(`experience.${index}.endDate`) || '';
        const { month: startMonth, year: startYear } = parseMonthYear(startDate);
        const { month: endMonth, year: endYear } = parseMonthYear(endDate);

        return (
          <Card key={field.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Experience #{index + 1}</CardTitle>
                <Button type="button" variant="ghost" onClick={() => remove(index)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <Label>Job Title*</Label>
                <Controller name={`experience.${index}.role`} control={form.control} render={({ field: f }) => <Input {...f} />} />
              </div>
              <div>
                <Label>Company Name*</Label>
                <Controller name={`experience.${index}.company`} control={form.control} render={({ field: f }) => <Input {...f} />} />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label>Start Month</Label>
                  <select
                    className="h-10 w-full rounded-md border border-input px-3"
                    value={startMonth}
                    onChange={(e) => {
                      form.setValue(`experience.${index}.startDate`, composeMonthYear(e.target.value, startYear));
                    }}
                  >
                    <option value="">Month</option>
                    {months.map((m) => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <Label>Start Year</Label>
                  <Input
                    value={startYear}
                    onChange={(e) => {
                      form.setValue(`experience.${index}.startDate`, composeMonthYear(startMonth, e.target.value));
                    }}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label>End Month</Label>
                  <select
                    className="h-10 w-full rounded-md border border-input px-3"
                    value={endMonth}
                    disabled={current}
                    onChange={(e) => {
                      form.setValue(`experience.${index}.endDate`, composeMonthYear(e.target.value, endYear));
                    }}
                  >
                    <option value="">Month</option>
                    {months.map((m) => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <Label>End Year</Label>
                  <Input
                    disabled={current}
                    value={endYear}
                    onChange={(e) => {
                      form.setValue(`experience.${index}.endDate`, composeMonthYear(endMonth, e.target.value));
                    }}
                  />
                </div>
              </div>
              <Controller
                name={`experience.${index}.current`}
                control={form.control}
                render={({ field: f }) => (
                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={f.value}
                      onChange={(e) => {
                        f.onChange(e.target.checked);
                        if (e.target.checked) form.setValue(`experience.${index}.endDate`, '');
                      }}
                    />
                    I currently work here
                  </label>
                )}
              />
              <div>
                <div className="mb-1 flex items-center justify-between">
                  <Label>Description</Label>
                  <AIAssistButton onClick={() => onImprove(index)} disabled={aiLoading} />
                </div>
                <Controller
                  name={`experience.${index}.description`}
                  control={form.control}
                  render={({ field: f }) => <Textarea rows={4} {...f} />}
                />
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
