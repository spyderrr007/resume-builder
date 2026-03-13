import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PenTool, Sparkles, FileText, LayoutTemplate, ArrowRight, Lock } from 'lucide-react';
import { defaultResumeData } from '@/types/resume';
import Classic from '@/components/templates/Classic';
import Modern from '@/components/templates/Modern';
import Executive from '@/components/templates/Executive';

const features = [
  { 
    title: 'Resume Builder', 
    text: 'Create polished resumes with structured sections and real-time preview.',
    icon: <PenTool className="h-6 w-6 text-violet-500" />,
    className: 'md:col-span-2'
  },
  { 
    title: 'AI Assistance', 
    text: 'Generate summaries, improve bullets, and suggest role-specific skills instantly.',
    icon: <Sparkles className="h-6 w-6 text-indigo-500" />,
    className: 'md:col-span-1'
  },
  { 
    title: 'PDF Export', 
    text: 'Download print-ready A4 resumes with perfect template styling.',
    icon: <FileText className="h-6 w-6 text-fuchsia-500" />,
    className: 'md:col-span-1'
  },
  { 
    title: 'Premium Templates', 
    text: 'Choose from Classic, Modern, and high-impact Executive layouts.',
    icon: <LayoutTemplate className="h-6 w-6 text-blue-500" />,
    className: 'md:col-span-2'
  },
];

const sampleData = {
  ...defaultResumeData,
  personal: {
    ...defaultResumeData.personal,
    name: 'Alex Johnson',
    email: 'alex@email.com',
    phone: '+91 9999999999',
    location: 'Bengaluru',
    summary: 'Product-focused engineer with strong ownership and execution skills.',
  },
  experience: [
    {
      id: '1',
      company: 'Acme Corp',
      role: 'Frontend Developer',
      startDate: 'Jan 2022',
      endDate: '',
      current: true,
      description: 'Built scalable web interfaces and improved loading performance.',
    },
  ],
  skills: ['React.js', 'TypeScript', 'Next.js', 'Communication'],
};

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Top Navigation */}
      <header className="absolute top-0 z-50 w-full px-4 pt-6 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/" className="text-xl font-bold tracking-tight text-gradient">
            Resume Builder
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost" className="text-sm font-medium text-muted-foreground hover:text-foreground">
                Log in
              </Button>
            </Link>
            <Link href="/signup">
              <Button className="rounded-full px-6 text-sm font-medium shadow-lg shadow-violet-500/20">
                Sign up
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Animated Hero Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-violet-500/20 blur-[100px] animate-pulse-glow" />
      <div className="absolute top-[20%] right-[-5%] h-[400px] w-[400px] rounded-full bg-indigo-500/20 blur-[100px] animate-pulse-glow" style={{ animationDelay: '1s' }} />

      <section className="relative mx-auto flex max-w-6xl flex-col items-center justify-center px-4 pt-32 pb-24 text-center">
        <div className="animate-fade-in-up">
          <h1 className="mt-4 text-5xl font-black tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
            Build your <span className="text-gradient">Perfect Resume</span> <br className="hidden md:block" /> in minutes.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            AI-powered resume builder equipped with highly curated templates designed to get you hired faster.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/signup">
              <Button size="lg" className="h-14 px-8 text-base shadow-xl shadow-violet-500/25 transition-all hover:scale-105">
                Get Started Free <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/templates">
              <Button variant="outline" size="lg" className="h-14 border-border bg-background/50 backdrop-blur-sm px-8 text-base transition-all hover:bg-accent hover:text-accent-foreground">
                Browse Templates
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-4 pb-24">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Everything you need to succeed</h2>
          <p className="mt-4 text-muted-foreground">Focus on your career, let us handle the formatting.</p>
        </div>
        
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {features.map((feature, i) => (
            <div 
              key={feature.title} 
              className={`glass-card group relative overflow-hidden rounded-3xl p-8 ${feature.className}`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="absolute right-0 top-0 -mr-8 -mt-8 h-32 w-32 rounded-full bg-gradient-to-br from-violet-500/20 to-indigo-500/20 blur-2xl transition-all duration-500 group-hover:scale-150" />
              <div className="relative z-10">
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-black/5 dark:bg-black/20 dark:ring-white/10 shadow-sm">
                  {feature.icon}
                </div>
                <h3 className="mb-2 text-2xl font-bold tracking-tight">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-4 pb-32">
        <div className="mb-12 flex items-center justify-between">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Premium Templates</h2>
          <Link href="/templates" className="hidden text-sm font-medium text-violet-500 hover:text-violet-600 sm:flex items-center gap-1">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { id: 'classic', name: 'Classic', desc: 'Minimalist & traditional', preview: <Classic data={sampleData} /> }, 
            { id: 'modern', name: 'Modern', desc: 'Clean, two-column layout', preview: <Modern data={sampleData} /> }, 
            { id: 'executive', name: 'Executive', desc: 'High-impact design', preview: <Executive data={sampleData} /> }
          ].map((tpl) => (
            <div key={tpl.name} className="glass-card group cursor-pointer overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-violet-500/10">
              <div className="p-6">
                <div className="relative mb-6 h-[339px] w-[240px] overflow-hidden rounded-xl border border-black/5 bg-background shadow-inner dark:border-white/10 mx-auto">
                   <div style={{ transform: 'scale(0.302)', transformOrigin: 'top left', width: '794px', height: '1123px' }}>
                     {tpl.preview}
                   </div>
                   {tpl.id === 'executive' && (
                     <div className="absolute inset-0 z-10 flex items-center justify-center bg-background/60 backdrop-blur-[2px]">
                       <div className="flex h-16 w-16 items-center justify-center rounded-full bg-black/80 text-white shadow-2xl backdrop-blur-md dark:bg-white/10">
                         <Lock className="h-6 w-6" />
                       </div>
                     </div>
                   )}
                </div>
                <h3 className="text-xl font-bold">{tpl.name}</h3>
                <p className="text-sm text-muted-foreground">{tpl.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
