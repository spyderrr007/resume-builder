'use client';

import { Controller, UseFormReturn, useFieldArray } from 'react-hook-form';
import { Trash2 } from 'lucide-react';
import { ResumeData } from '@/types/resume';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { months } from '@/lib/utils';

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

const degrees = ["Bachelor's", "Master's", 'PhD', 'Diploma', 'Other'] as const;

export default function EducationSection({ form }: { form: UseFormReturn<ResumeData> }) {
  const { fields, append, remove } = useFieldArray({ control: form.control, name: 'education' });

  return (
    <div className="space-y-4">
      <Button
        type="button"
        onClick={() =>
          append({
            id: crypto.randomUUID(),
            institution: '',
            degree: "Bachelor's",
            field: '',
            startDate: '',
            endDate: '',
            grade: '',
          })
        }
      >
        Add Education
      </Button>
      {fields.map((field, index) => {
        const startDate = form.watch(`education.${index}.startDate`) || '';
        const endDate = form.watch(`education.${index}.endDate`) || '';
        const { month: startMonth, year: startYear } = parseMonthYear(startDate);
        const { month: endMonth, year: endYear } = parseMonthYear(endDate);

        return (
          <Card key={field.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Education #{index + 1}</CardTitle>
                <Button type="button" variant="ghost" onClick={() => remove(index)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <Label>Institution Name*</Label>
                <Controller name={`education.${index}.institution`} control={form.control} render={({ field: f }) => <Input {...f} />} />
              </div>
              <div>
                <Label>Degree*</Label>
                <Controller
                  name={`education.${index}.degree`}
                  control={form.control}
                  render={({ field: f }) => (
                    <Select value={f.value} onChange={f.onChange}>
                      {degrees.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </Select>
                  )}
                />
              </div>
              <div>
                <Label>Field of Study*</Label>
                <Controller name={`education.${index}.field`} control={form.control} render={({ field: f }) => <Input {...f} />} />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label>Start Month</Label>
                  <select
                    className="h-10 w-full rounded-md border border-input px-3"
                    value={startMonth}
                    onChange={(e) => form.setValue(`education.${index}.startDate`, composeMonthYear(e.target.value, startYear))}
                  >
                    <option value="">Month</option>
                    {months.map((m) => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <Label>Start Year</Label>
                  <Input value={startYear} onChange={(e) => form.setValue(`education.${index}.startDate`, composeMonthYear(startMonth, e.target.value))} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label>End Month</Label>
                  <select
                    className="h-10 w-full rounded-md border border-input px-3"
                    value={endMonth}
                    onChange={(e) => form.setValue(`education.${index}.endDate`, composeMonthYear(e.target.value, endYear))}
                  >
                    <option value="">Month</option>
                    {months.map((m) => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <Label>End Year</Label>
                  <Input value={endYear} onChange={(e) => form.setValue(`education.${index}.endDate`, composeMonthYear(endMonth, e.target.value))} />
                </div>
              </div>
              <div>
                <Label>Grade/GPA</Label>
                <Controller name={`education.${index}.grade`} control={form.control} render={({ field: f }) => <Input {...f} />} />
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
