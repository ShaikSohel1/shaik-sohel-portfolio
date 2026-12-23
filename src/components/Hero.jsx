import { ArrowRight, ArrowUpRight, Cloud, Code2, Layers, Server } from 'lucide-react'
import { PROFILE, PROJECTS } from '../data/projects'
import Reveal from './Reveal'

export default function Hero() {
  return (
    <section id="home" className="pt-10 sm:pt-14 pb-16 sm:pb-24">
      {/* Split 2-Column Hero */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Copy & CTAs */}
        <div className="lg:col-span-7 text-center lg:text-left">
          {/* Status Pill */}
          <Reveal immediate delay={0}>
            <div className="inline-flex items-center gap-2.5 rounded-full bg-white border border-[#EAEAEA] px-4 py-1.5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] mb-6">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-60" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#22C55E]" />
              </span>
              <span className="text-xs sm:text-[13px] font-medium text-[#141414]">
                Available for full-time roles
              </span>
            </div>
          </Reveal>

          {/* Two-Tone Headline */}
          <Reveal immediate delay={50}>
            <h1 className="text-4xl sm:text-5xl xl:text-[60px] font-semibold tracking-tight leading-[1.1] mb-6">
              <span className="block">
                <span className="text-[#141414]">Systems</span>{' '}
                <span className="text-[#9CA3AF]">that Scale.</span>
              </span>
              <span className="block mt-1">
                <span className="text-[#141414]">Interfaces</span>{' '}
                <span className="text-[#9CA3AF]">that Click.</span>
              </span>
            </h1>
          </Reveal>

          {/* Concise Subtitle with inline icons & color highlights */}
          <Reveal immediate delay={100}>
            <p className="max-w-xl mx-auto lg:mx-0 text-[15px] sm:text-[17px] text-[#71717A] leading-relaxed mb-8">
              I&apos;m <strong className="font-semibold text-[#141414]">Shaik Sohel</strong>, a
              full-stack engineer building{' '}
              <span className="inline-flex items-center gap-1 font-semibold text-[#141414]">
                Java &amp; Spring Boot
                <Server className="w-4 h-4 text-[#141414] inline" />
              </span>{' '}
              APIs, clean{' '}
              <span className="inline-flex items-center gap-1 font-semibold text-[#3B82F6]">
                React
                <Code2 className="w-4 h-4 text-[#3B82F6] inline" />
              </span>{' '}
              UIs, and{' '}
              <span className="inline-flex items-center gap-1 font-semibold text-[#22C55E]">
                cloud-ready
                <Cloud className="w-4 h-4 text-[#22C55E] inline" />
              </span>{' '}
              apps.
            </p>
          </Reveal>

          {/* Hero Action Buttons */}
          <Reveal immediate delay={150}>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#141414] text-white px-5 py-3 text-sm font-medium shadow-[0_6px_18px_rgba(0,0,0,0.16)] hover:bg-[#222222] hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>Let&apos;s Connect</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-white text-[#141414] border border-[#E5E5E5] px-5 py-3 text-sm font-medium shadow-[0_2px_10px_rgba(0,0,0,0.05)] hover:bg-gray-50 hover:-translate-y-0.5 transition-all duration-200"
              >
                <Layers className="w-4 h-4 text-[#52525B]" />
                <span>View Projects</span>
              </a>
            </div>
          </Reveal>
        </div>

        {/* Right Column: Large Portrait Card */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <Reveal immediate delay={100}>
            <div className="w-64 sm:w-72 lg:w-[340px] aspect-[4/5] rounded-3xl bg-white p-2 border border-gray-200 shadow-[0_12px_40px_rgba(0,0,0,0.08)]">
              <div className="w-full h-full rounded-2xl border border-dashed border-gray-300 p-1.5 bg-[#FAFAFA]">
                <img
                  src="/images/profile.png"
                  alt="Shaik Sohel"
                  decoding="async"
                  className="w-full h-full object-cover object-top rounded-xl"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Horizontal Project Preview Strip */}
      <div className="mt-14 sm:mt-16 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.id} immediate delay={idx * 50}>
              <a
                href={`#project-${project.id}`}
                className="group block rounded-2xl bg-white border border-[#EAEAEA] p-3 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:-translate-y-1 transition-transform duration-200"
              >
                <div className="flex items-center justify-between px-2 pb-2 border-b border-[#F2F2F2]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#E4E4E7]" />
                    <span className="w-2 h-2 rounded-full bg-[#E4E4E7]" />
                    <span className="w-2 h-2 rounded-full bg-[#E4E4E7]" />
                  </div>
                  <span className="text-[11px] font-medium text-[#8E8E93] truncate mx-2">
                    {project.name}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#8E8E93] group-hover:text-[#141414] transition-colors shrink-0" />
                </div>

                <div className="mt-2.5 aspect-[16/10] w-full rounded-xl overflow-hidden border border-[#F0F0F0] bg-white">
                  <img
                    src={project.image}
                    alt={`${project.name} — ${project.subtitle}`}
                    decoding="async"
                    className="w-full h-full object-contain object-top group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
