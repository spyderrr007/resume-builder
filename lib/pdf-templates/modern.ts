import { ResumeData } from '@/types/resume';

export function generateModernHTML(data: ResumeData): string {
  const exp = data.experience
    .map((e) => `<div style="font-size:11px;margin-bottom:10px;"><strong>${e.company}</strong><div style="color:#4b5563;">${e.role} · ${e.current ? `${e.startDate} - Present` : `${e.startDate} - ${e.endDate}`}</div><div style="white-space:pre-line;">${e.description}</div></div>`)
    .join('');
  const projects = data.projects
    .map(
      (p) =>
        `<div style="font-size:11px;margin-bottom:10px;"><strong>${p.name}</strong><div style="color:#374151;">${p.description || ''}</div><div style="color:#6b7280;">${p.technologies ? `Tech: ${p.technologies}` : ''}</div><div style="color:#6b7280;">${p.link || ''}</div></div>`
    )
    .join('');
  const skills = data.skills.map((s) => `<span style="background:#334155;color:#fff;border-radius:999px;padding:2px 8px;font-size:10px;display:inline-block;margin:2px;">${s}</span>`).join('');

  const projectsSection = data.projects.length
    ? `<div style="margin-top:18px;"><div class="h">Projects</div><div style="margin-top:8px;">${projects}</div></div>`
    : '';

  return `<!DOCTYPE html><html><head><meta charset="utf-8" /><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet"><style>body{margin:0;font-family:Inter,sans-serif}.page{width:794px;min-height:1123px;display:flex}.left{width:32%;background:#1e293b;color:#fff;padding:28px;box-sizing:border-box}.right{width:68%;padding:32px;box-sizing:border-box}.top{height:6px;background:#6366f1;margin:-32px -32px 18px}.h{color:#6366f1;font-size:11px;text-transform:uppercase;border-left:3px solid #6366f1;padding-left:8px;font-weight:700}</style></head><body><div class="page"><div class="left"><div style="width:64px;height:64px;background:#6366f1;border-radius:999px;display:flex;align-items:center;justify-content:center;font-weight:700;">${(data.personal.name||'YN').slice(0,2).toUpperCase()}</div><div style="margin-top:10px;font-weight:700;">${data.personal.name || 'Your Name'}</div><div style="font-size:12px;color:#a5b4fc;">${data.experience[0]?.role || 'Your Role'}</div><div style="margin-top:16px;font-size:12px;">CONTACT</div><div style="font-size:11px;margin-top:6px;">${data.personal.email}<br/>${data.personal.phone}<br/>${data.personal.location}<br/>${data.personal.linkedin}</div><div style="margin-top:16px;font-size:12px;">SKILLS</div><div style="margin-top:6px;">${skills}</div></div><div class="right"><div class="top"></div><div><div class="h">Professional Summary</div><div style="font-size:11px;color:#374151;margin-top:8px;">${data.personal.summary || ''}</div></div><div style="margin-top:18px;"><div class="h">Experience</div><div style="margin-top:8px;">${exp}</div></div>${projectsSection}</div></div></body></html>`;
}
