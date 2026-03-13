import { ResumeData } from '@/types/resume';

export function generateClassicHTML(data: ResumeData): string {
  const experiences = data.experience
    .map(
      (e) => `<div style="margin-bottom:10px;"><div style="display:flex;justify-content:space-between;font-size:11px;"><strong>${e.company}</strong><span>${e.current ? `${e.startDate} - Present` : `${e.startDate} - ${e.endDate}`}</span></div><div style="font-style:italic;font-size:11px;">${e.role}</div><div style="font-size:11px;white-space:pre-line;">${e.description}</div></div>`
    )
    .join('');

  const education = data.education
    .map((e) => `<div style="font-size:11px;margin-bottom:8px;"><strong>${e.institution}</strong><div>${e.degree} in ${e.field}</div><div>${e.startDate} - ${e.endDate}</div></div>`)
    .join('');

  const projects = data.projects
    .map(
      (p) =>
        `<div style="font-size:11px;margin-bottom:8px;"><strong>${p.name}</strong><div>${p.description || ''}</div><div>${p.technologies ? `Tech: ${p.technologies}` : ''}</div><div>${p.link || ''}</div></div>`
    )
    .join('');

  const projectsSection = data.projects.length
    ? `<div class="section"><div class="title">Projects</div><div style="margin-top:8px;">${projects}</div></div>`
    : '';

  return `<!DOCTYPE html><html><head><meta charset="utf-8" /><link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet"><style>body{margin:0;font-family:Inter,sans-serif;color:#374151}.page{width:794px;min-height:1123px;padding:48px;box-sizing:border-box}.heading{font-family:Georgia,serif;color:#1e3a5f;font-size:32px;font-weight:700;text-align:center}.sub{font-size:11px;color:#6b7280;text-align:center;margin-top:6px}.section{margin-top:20px}.title{font-family:Georgia,serif;border-bottom:2px solid #1e3a5f;color:#1e3a5f;font-size:14px;text-transform:uppercase;letter-spacing:.08em;padding-bottom:4px}</style></head><body><div class="page"><div class="heading">${data.personal.name || 'Your Name'}</div><div class="sub">${[data.personal.email, data.personal.phone, data.personal.location, data.personal.linkedin].filter(Boolean).join(' · ')}</div><div class="section"><div class="title">Summary</div><div style="font-size:11px;margin-top:8px;">${data.personal.summary || ''}</div></div><div class="section"><div class="title">Experience</div><div style="margin-top:8px;">${experiences}</div></div><div class="section"><div class="title">Education</div><div style="margin-top:8px;">${education}</div></div><div class="section"><div class="title">Skills</div><div style="font-size:11px;margin-top:8px;">${data.skills.join(', ')}</div></div>${projectsSection}</div></body></html>`;
}
