'use client';

import { KeyboardEvent, useState } from 'react';
import { UseFormReturn } from 'react-hook-form';
import { ResumeData } from '@/types/resume';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useAI } from '@/hooks/useAI';
import { toast } from 'sonner';

export default function SkillsSection({ form }: { form: UseFormReturn<ResumeData> }) {
  const [value, setValue] = useState('');
  const [open, setOpen] = useState(false);
  const [targetRole, setTargetRole] = useState('');
  const [suggested, setSuggested] = useState<string[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const { loading, suggestSkills } = useAI();

  const skills = form.watch('skills');

  function addSkill(skill: string) {
    const next = skill.trim();
    if (!next) return;
    if (skills.includes(next)) return;
    form.setValue('skills', [...skills, next], { shouldDirty: true });
  }

  function onEnter(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter') {
      event.preventDefault();
      addSkill(value);
      setValue('');
    }
  }

  async function suggest() {
    try {
      const list = await suggestSkills({ targetRole, existingSkills: skills });
      setSuggested(list);
      setSelected([]);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to suggest skills';
      toast.error(message);
    }
  }

  function addSelected() {
    const merged = Array.from(new Set([...skills, ...selected]));
    form.setValue('skills', merged, { shouldDirty: true });
    setOpen(false);
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Input value={value} onChange={(e) => setValue(e.target.value)} onKeyDown={onEnter} placeholder="Add a skill" />
        <Button
          type="button"
          onClick={() => {
            addSkill(value);
            setValue('');
          }}
        >
          Add
        </Button>
      </div>

      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <Badge key={skill} className="gap-2">
            {skill}
            <button
              type="button"
              onClick={() => form.setValue('skills', skills.filter((x) => x !== skill), { shouldDirty: true })}
            >
              ×
            </button>
          </Badge>
        ))}
      </div>

      <Button type="button" variant="outline" onClick={() => setOpen(true)}>
        Suggest Skills with AI
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Suggest Skills</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <Input value={targetRole} onChange={(e) => setTargetRole(e.target.value)} placeholder="Target job role" />
            <Button onClick={() => void suggest()} disabled={loading || !targetRole}>
              {loading ? 'Generating...' : 'Suggest'}
            </Button>
            <div className="grid grid-cols-2 gap-2">
              {suggested.map((skill) => {
                const active = selected.includes(skill);
                return (
                  <label key={skill} className="flex items-center gap-2 rounded border p-2 text-sm">
                    <input
                      type="checkbox"
                      checked={active}
                      onChange={(e) => {
                        if (e.target.checked) setSelected((prev) => [...prev, skill]);
                        else setSelected((prev) => prev.filter((x) => x !== skill));
                      }}
                    />
                    {skill}
                  </label>
                );
              })}
            </div>
            <Button onClick={addSelected} disabled={!selected.length}>
              Add Selected
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
