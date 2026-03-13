'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Resume } from '@/types/resume';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { PlusCircle, Pencil, Download, Trash2, Edit3, FileText } from 'lucide-react';
import { AlertDialog } from '@/components/ui/alert-dialog';

export default function ResumeGrid({ initialResumes }: { initialResumes: Resume[] }) {
  const [resumes, setResumes] = useState<Resume[]>(initialResumes);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  async function deleteResume(id: string) {
    const res = await fetch(`/api/resume/${id}`, { method: 'DELETE' });
    if (!res.ok) {
      toast.error('Failed to delete resume');
      return;
    }
    setResumes((prev) => prev.filter((resume) => resume.id !== id));
    toast.success('Resume deleted');
    setDeleteId(null);
  }

  async function downloadResume(resume: Resume) {
    const res = await fetch('/api/pdf', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        resumeData: resume.data,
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
    toast.success('PDF downloaded');
  }

  async function renameResume(resume: Resume) {
    const nextTitle = window.prompt('Enter new resume name', resume.title || 'Untitled Resume');
    if (!nextTitle) return;

    const trimmed = nextTitle.trim();
    if (!trimmed) {
      toast.error('Resume name cannot be empty');
      return;
    }

    const res = await fetch(`/api/resume/${resume.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: trimmed }),
    });

    if (!res.ok) {
      toast.error('Failed to rename resume');
      return;
    }

    const updated = (await res.json()) as Resume;
    setResumes((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
    toast.success('Resume renamed');
  }

  if (!resumes.length) {
    return (
      <div className="animate-fade-in-up flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-violet-500/20 bg-violet-500/5 px-6 py-24 text-center transition-colors hover:border-violet-500/40 hover:bg-violet-500/10">
        <div className="mb-4 rounded-full bg-violet-500/10 p-4">
          <FileText className="h-8 w-8 text-violet-500" />
        </div>
        <h3 className="mb-2 text-xl font-semibold">No resumes yet</h3>
        <p className="mb-6 max-w-sm text-muted-foreground">Get started by creating your first resume or choosing a template.</p>
        <Link href="/templates">
          <Button className="rounded-full shadow-lg shadow-violet-500/20"><PlusCircle className="mr-2 h-4 w-4" /> Create Resume</Button>
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {resumes.map((resume, index) => (
          <div key={resume.id} className="animate-fade-in-up glass-card group flex flex-col justify-between rounded-3xl p-5 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-violet-500/10" style={{ animationDelay: `${index * 0.1}s` }}>
            <div>
              <div className="mb-4 flex items-center justify-between">
                <Badge className="bg-violet-100 font-medium text-violet-700 hover:bg-violet-100 dark:bg-violet-500/20 dark:text-violet-300">
                  {resume.template_id}
                </Badge>
              </div>
              <h3 className="line-clamp-1 text-xl font-bold tracking-tight">{resume.title || 'Untitled Resume'}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Last updated {new Date(resume.updated_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
              </p>
            </div>
            
            <div className="mt-8 flex items-center gap-2">
              <Link href={`/editor/${resume.id}`} className="flex-1">
                <Button className="w-full bg-foreground text-background hover:bg-foreground/90 backdrop-blur-sm shadow-sm transition-all group-hover:bg-primary group-hover:text-primary-foreground">
                  <Pencil className="mr-2 h-4 w-4" /> Edit
                </Button>
              </Link>
              <Button size="sm" variant="outline" className="shrink-0 h-10 w-10 p-0 rounded-xl bg-background/50 hover:bg-background" onClick={() => downloadResume(resume)} title="Download PDF">
                <Download className="h-4 w-4 text-muted-foreground" />
              </Button>
              <Button size="sm" variant="outline" className="shrink-0 h-10 w-10 p-0 rounded-xl bg-background/50 hover:bg-red-500/10 hover:text-red-500 hover:border-red-500/20" onClick={() => setDeleteId(resume.id)} title="Delete Resume">
                <Trash2 className="h-4 w-4 text-muted-foreground hover:text-red-500" />
              </Button>
            </div>
          </div>
        ))}
      </div>
      <AlertDialog
        open={Boolean(deleteId)}
        title="Delete resume"
        description="This action cannot be undone. This will permanently delete your resume and remove its data from our servers."
        onCancel={() => setDeleteId(null)}
        onConfirm={() => {
          if (deleteId) void deleteResume(deleteId);
        }}
      />
    </>
  );
}
