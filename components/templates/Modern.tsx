import { Mail, MapPin, Phone, Linkedin } from 'lucide-react';
import { ResumeData } from '@/types/resume';

export default function Modern({ data }: { data: ResumeData }) {
  return (
    <div className="flex h-[1123px] w-[794px] bg-white" style={{ fontFamily: 'Inter, sans-serif' }}>
      <aside className="w-[32%] bg-slate-800 p-7 text-white">
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-indigo-500 text-xl font-bold">
          {(data.personal.name || 'YN')
            .split(' ')
            .map((x) => x[0])
            .join('')
            .slice(0, 2)
            .toUpperCase()}
        </div>
        <h2 className="text-lg font-bold">{data.personal.name || 'Your Name'}</h2>
        <p className="text-xs text-indigo-300">{data.experience[0]?.role || 'Your Role'}</p>
        <div className="mt-6 space-y-3">
          <p className="text-xs font-semibold">CONTACT</p>
          <p className="flex items-center gap-2 text-xs"><Mail size={12} /> {data.personal.email}</p>
          <p className="flex items-center gap-2 text-xs"><Phone size={12} /> {data.personal.phone}</p>
          <p className="flex items-center gap-2 text-xs"><MapPin size={12} /> {data.personal.location}</p>
          <p className="flex items-center gap-2 text-xs"><Linkedin size={12} /> {data.personal.linkedin}</p>
        </div>
        <div className="mt-6">
          <p className="mb-2 text-xs font-semibold">SKILLS</p>
          <div className="flex flex-wrap gap-1">
            {data.skills.map((skill) => (
              <span key={skill} className="rounded-full bg-slate-700 px-2 py-1 text-[10px]">
                {skill}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-6">
          <p className="mb-2 text-xs font-semibold">EDUCATION</p>
          <div className="space-y-2 text-[10px]">
            {data.education.map((edu) => (
              <div key={edu.id}>
                <p className="font-bold">{edu.institution}</p>
                <p>{edu.degree} {edu.field}</p>
                <p>{edu.startDate} - {edu.endDate}</p>
              </div>
            ))}
          </div>
        </div>
      </aside>

      <main className="w-[68%] bg-white p-8">
        <div className="-mx-8 -mt-8 mb-6 h-1.5 bg-indigo-500" />
        <section>
          <h3 className="border-l-4 border-indigo-500 pl-2 text-[11px] font-semibold uppercase text-indigo-500">
            Professional Summary
          </h3>
          <p className="mt-2 text-[11px] text-gray-700">{data.personal.summary}</p>
        </section>

        <section className="mt-6">
          <h3 className="border-l-4 border-indigo-500 pl-2 text-[11px] font-semibold uppercase text-indigo-500">
            Experience
          </h3>
          <div className="mt-2 space-y-3">
            {data.experience.map((exp) => (
              <div key={exp.id} className="text-[11px]">
                <p className="font-semibold">{exp.company}</p>
                <p className="text-gray-600">{exp.role} · {exp.current ? `${exp.startDate} - Present` : `${exp.startDate} - ${exp.endDate}`}</p>
                <p className="whitespace-pre-line text-gray-700">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h3 className="border-l-4 border-indigo-500 pl-2 text-[11px] font-semibold uppercase text-indigo-500">
            Projects
          </h3>
          <div className="mt-2 space-y-3">
            {data.projects.map((p) => (
              <div key={p.id} className="text-[11px]">
                <p className="font-semibold">{p.name}</p>
                <p>{p.description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
