import { ResumeData } from '@/types/resume';

export function generateExecutiveHTML(data: ResumeData): string {
  const exp = data.experience
    .map((e) => `<div style="border-left:3px solid #667eea;padding-left:12px;margin-bottom:12px;"><div style="font-size:13px;font-weight:700;color:#111827;">${e.company}</div><div style="display:flex;justify-content:space-between;font-size:11px;"><span>${e.role}</span><span>${e.current ? `${e.startDate} - Present` : `${e.startDate} - ${e.endDate}`}</span></div><div style="font-size:11px;white-space:pre-line;color:#4b5563;">${e.description}</div></div>`)
    .join('');
  const skills = data.skills.map((s) => `<div style="background:#f3f4f6;border-radius:6px;padding:4px;text-align:center;font-size:11px;">${s}</div>`).join('');
  const projects = data.projects
    .map(
      (p) =>
        `<div style="border:1px solid #e5e7eb;border-radius:8px;padding:8px;box-shadow:0 1px 2px rgba(0,0,0,.08);margin-bottom:8px;"><div style="font-size:12px;font-weight:700;color:#111827;">${p.name}</div><div style="font-size:11px;color:#4b5563;">${p.description || ''}</div><div style="font-size:11px;color:#6b7280;">${p.technologies ? `Tech: ${p.technologies}` : ''}</div><div style="font-size:11px;color:#6b7280;">${p.link || ''}</div></div>`
    )
    .join('');

  const projectsSection = data.projects.length
    ? `<div class="title" style="margin-top:16px;">Projects</div>${projects}`
    : '';

  return `<!DOCTYPE html><html><head><meta charset="utf-8" /><link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet"><style>body{margin:0;font-family:Nunito,sans-serif}.page{width:794px;min-height:1123px}.head{background:linear-gradient(135deg,#667eea,#764ba2);padding:40px;text-align:center;color:#fff}.content{padding:40px}.title{color:#667eea;font-size:13px;text-transform:uppercase;letter-spacing:.08em;border-bottom:1px solid #667eea;padding-bottom:4px;margin-bottom:10px}</style></head><body><div class="page"><div class="head"><div style="font-size:36px;font-weight:800;">${data.personal.name || 'Your Name'}</div><div style="font-size:16px;opacity:.6;">${data.experience[0]?.role || 'Professional Title'}</div><div style="font-size:12px;margin-top:8px;">${[data.personal.email, data.personal.phone, data.personal.location].filter(Boolean).join(' · ')}</div></div><div class="content"><div class="title">Summary</div><div style="font-size:11px;color:#4b5563;">${data.personal.summary || ''}</div><div class="title" style="margin-top:16px;">Experience</div>${exp}<div class="title">Skills</div><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">${skills}</div>${projectsSection}<div class="title" style="margin-top:16px;">Certifications</div><div style="font-size:11px;color:#6b7280;">Add your certifications</div></div></div></body></html>`;
}
