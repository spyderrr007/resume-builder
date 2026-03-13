import { ResumeData } from '@/types/resume';

export default function Classic({ data }: { data: ResumeData }) {
  return (
    <div className="h-[1123px] w-[794px] bg-white p-12 text-[#374151]" style={{ fontFamily: 'system-ui' }}>
      <h1 className="text-center text-[32px] font-bold text-[#1e3a5f]" style={{ fontFamily: 'Georgia, serif' }}>
        {data.personal.name || 'Your Name'}
      </h1>
      <p className="mt-2 text-center text-[11px] text-gray-500">
        {[data.personal.email, data.personal.phone, data.personal.location, data.personal.linkedin]
          .filter(Boolean)
          .join(' · ')}
      </p>

      {data.personal.summary && (
        <section className="mt-6">
          <h2 className="border-b-2 border-[#1e3a5f] pb-1 text-[14px] uppercase tracking-wide text-[#1e3a5f]" style={{ fontFamily: 'Georgia, serif' }}>
            Summary
          </h2>
          <p className="mt-2 text-[11px] leading-relaxed">{data.personal.summary}</p>
        </section>
      )}

      <section className="mt-6">
        <h2 className="border-b-2 border-[#1e3a5f] pb-1 text-[14px] uppercase tracking-wide text-[#1e3a5f]" style={{ fontFamily: 'Georgia, serif' }}>
          Experience
        </h2>
        <div className="space-y-3 pt-2">
          {data.experience.map((exp) => (
            <div key={exp.id}>
              <div className="flex justify-between text-[11px]">
                <p className="font-semibold">{exp.company}</p>
                <p>{exp.current ? `${exp.startDate} - Present` : `${exp.startDate} - ${exp.endDate}`}</p>
              </div>
              <p className="text-[11px] italic">{exp.role}</p>
              <p className="text-[11px] whitespace-pre-line">{exp.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6">
        <h2 className="border-b-2 border-[#1e3a5f] pb-1 text-[14px] uppercase tracking-wide text-[#1e3a5f]" style={{ fontFamily: 'Georgia, serif' }}>
          Education
        </h2>
        <div className="space-y-2 pt-2">
          {data.education.map((edu) => (
            <div key={edu.id} className="text-[11px]">
              <p className="font-semibold">{edu.institution}</p>
              <p>{edu.degree} in {edu.field}</p>
              <p>{edu.startDate} - {edu.endDate}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6">
        <h2 className="border-b-2 border-[#1e3a5f] pb-1 text-[14px] uppercase tracking-wide text-[#1e3a5f]" style={{ fontFamily: 'Georgia, serif' }}>
          Skills
        </h2>
        <p className="pt-2 text-[11px]">{data.skills.join(', ')}</p>
      </section>

      {data.projects.length > 0 && (
        <section className="mt-6">
          <h2 className="border-b-2 border-[#1e3a5f] pb-1 text-[14px] uppercase tracking-wide text-[#1e3a5f]" style={{ fontFamily: 'Georgia, serif' }}>
            Projects
          </h2>
          <div className="space-y-2 pt-2">
            {data.projects.map((project) => (
              <div key={project.id} className="text-[11px]">
                <p className="font-semibold">{project.name}</p>
                <p>{project.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
