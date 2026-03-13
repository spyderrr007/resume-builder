import { ResumeData } from '@/types/resume';

export default function Executive({ data }: { data: ResumeData }) {
  return (
    <div className="h-[1123px] w-[794px] bg-white" style={{ fontFamily: 'Nunito, sans-serif' }}>
      <header className="bg-gradient-to-br from-[#667eea] to-[#764ba2] px-10 py-10 text-center text-white">
        <h1 className="text-4xl font-bold">{data.personal.name || 'Your Name'}</h1>
        <p className="mt-1 text-base text-white/60">{data.experience[0]?.role || 'Professional Title'}</p>
        <p className="mt-3 text-xs">{[data.personal.email, data.personal.phone, data.personal.location].filter(Boolean).join(' · ')}</p>
      </header>

      <main className="space-y-6 px-10 py-8 text-[11px] text-gray-700">
        <section>
          <h2 className="border-b border-[#667eea] pb-1 text-[13px] uppercase tracking-wide text-[#667eea]">Summary</h2>
          <p className="mt-2">{data.personal.summary}</p>
        </section>

        <section>
          <h2 className="border-b border-[#667eea] pb-1 text-[13px] uppercase tracking-wide text-[#667eea]">Experience</h2>
          <div className="mt-3 space-y-3">
            {data.experience.map((exp) => (
              <div key={exp.id} className="border-l-[3px] border-[#667eea] pl-3">
                <p className="text-[13px] font-bold text-gray-900">{exp.company}</p>
                <div className="flex justify-between">
                  <p>{exp.role}</p>
                  <p>{exp.current ? `${exp.startDate} - Present` : `${exp.startDate} - ${exp.endDate}`}</p>
                </div>
                <p className="whitespace-pre-line">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="border-b border-[#667eea] pb-1 text-[13px] uppercase tracking-wide text-[#667eea]">Skills</h2>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {data.skills.map((skill) => (
              <div key={skill} className="rounded bg-gray-100 px-2 py-1 text-center">
                {skill}
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="border-b border-[#667eea] pb-1 text-[13px] uppercase tracking-wide text-[#667eea]">Projects</h2>
          <div className="mt-2 space-y-2">
            {data.projects.map((project) => (
              <div key={project.id} className="rounded border p-2 shadow-sm">
                <p className="font-semibold text-gray-900">{project.name}</p>
                <p>{project.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="border-b border-[#667eea] pb-1 text-[13px] uppercase tracking-wide text-[#667eea]">Certifications</h2>
          <p className="mt-2 text-gray-500">Add your certifications</p>
        </section>
      </main>
    </div>
  );
}
