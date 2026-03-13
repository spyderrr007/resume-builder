'use client';

import { Controller, UseFormReturn, useFieldArray } from 'react-hook-form';
import { Trash2 } from 'lucide-react';
import { ResumeData } from '@/types/resume';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export default function ProjectsSection({ form }: { form: UseFormReturn<ResumeData> }) {
  const { fields, append, remove } = useFieldArray({ control: form.control, name: 'projects' });

  return (
    <div className="space-y-4">
      <Button
        type="button"
        onClick={() =>
          append({
            id: crypto.randomUUID(),
            name: '',
            description: '',
            link: '',
            technologies: '',
          })
        }
      >
        Add Project
      </Button>

      {fields.map((field, index) => {
        const tech = form.watch(`projects.${index}.technologies`) || '';
        const tags = tech
          .split(',')
          .map((x) => x.trim())
          .filter(Boolean);

        return (
          <Card key={field.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Project #{index + 1}</CardTitle>
                <Button type="button" variant="ghost" onClick={() => remove(index)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <Label>Project Name*</Label>
                <Controller name={`projects.${index}.name`} control={form.control} render={({ field: f }) => <Input {...f} />} />
              </div>
              <div>
                <Label>Description</Label>
                <Controller
                  name={`projects.${index}.description`}
                  control={form.control}
                  render={({ field: f }) => <Textarea rows={4} {...f} />}
                />
              </div>
              <div>
                <Label>Live Link</Label>
                <Controller name={`projects.${index}.link`} control={form.control} render={({ field: f }) => <Input {...f} />} />
              </div>
              <div>
                <Label>Technologies (comma-separated)</Label>
                <Controller
                  name={`projects.${index}.technologies`}
                  control={form.control}
                  render={({ field: f }) => <Input {...f} />}
                />
                <div className="mt-2 flex flex-wrap gap-1">
                  {tags.map((tag) => (
                    <span key={tag} className="rounded bg-muted px-2 py-1 text-xs">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
