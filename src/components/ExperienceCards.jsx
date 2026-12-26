import { ArrowRight, CheckCircle2, FileDown, Github, Linkedin, Send } from 'lucide-react'
import { PROFILE } from '../data/projects'
import Reveal from './Reveal'

const NXTWAVE_ITEMS = [
  'Environment configuration & production-ready workspace setup',
  'Log diagnostics & structured root-cause analysis',
  'Application troubleshooting across full-stack web builds',
  'API debugging, testing & issue resolution workflows',
  'Technical assessment operations & platform reliability support',
]

const EDUCATION_ITEMS = [
  'Integrated M.Tech in Software Engineering — 8.05 CGPA (2026)',
  'Microsoft Certified: Azure Fundamentals (AZ-900)',
  'Core focus on Java, Spring Boot, PostgreSQL & Cloud Architecture',
  'Production deployments across Vercel, Render, Supabase & Neon',
]

export default function ExperienceCards({ onOpenContact }) {
  return (
    <section id="experience" className="py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-center text-[#141414] mb-12 sm:mb-14">
            Experience &amp; Credentials
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* Left Card: Light Gray Dashed Header */}
          <Reveal delay={0} className="flex">
          <div className="w-full rounded-3xl bg-white border border-[#EAEAEA] p-3 shadow-[0_4px_24px_rgba(0,0,0,0.04)] flex flex-col">
            <div className="rounded-2xl bg-[#F4F4F5] border border-dashed border-gray-300 p-6 sm:p-7">
              <p className="text-xs font-medium uppercase tracking-wider text-[#71717A] mb-2">
                Work Experience
              </p>
              <h3 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#141414]">
                NxtWave
              </h3>
              <p className="mt-2 text-sm text-[#52525B]">
                Software Development Associate
              </p>
              <div className="mt-5 flex flex-wrap items-baseline gap-2">
                <span className="text-2xl sm:text-[26px] font-semibold tracking-tight text-[#141414]">
                  July 2026
                </span>
                <span className="text-xs sm:text-sm text-[#8E8E93]">
                  / Full-time (Trainee from April 2026)
                </span>
              </div>
            </div>

            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
              <ul className="space-y-3.5 mb-8">
                {NXTWAVE_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#3F3F46]">
                    <CheckCircle2 className="w-4 h-4 text-[#141414] shrink-0 mt-0.5 stroke-[1.8]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#141414] text-white px-5 py-3 text-sm font-medium shadow-[0_4px_14px_rgba(0,0,0,0.14)] hover:bg-[#222222] hover:-translate-y-0.5 transition-all"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-white text-[#141414] border border-[#E5E5E5] px-5 py-3 text-sm font-medium shadow-[0_2px_10px_rgba(0,0,0,0.04)] hover:bg-gray-50 hover:-translate-y-0.5 transition-all"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>
          </Reveal>

          {/* Right Card: Dark Charcoal Dashed Header */}
          <Reveal delay={80} className="flex">
          <div className="w-full rounded-3xl bg-white border border-[#EAEAEA] p-3 shadow-[0_4px_24px_rgba(0,0,0,0.04)] flex flex-col">
            <div className="rounded-2xl bg-[#1C1C1C] text-white border border-dashed border-neutral-600 p-6 sm:p-7">
              <p className="text-xs font-medium uppercase tracking-wider text-neutral-400 mb-2">
                Education &amp; Certification
              </p>
              <h3 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                VIT-AP University
              </h3>
              <p className="mt-2 text-sm text-neutral-300">
                Integrated M.Tech in Software Engineering
              </p>
              <div className="mt-5 flex flex-wrap items-baseline gap-2">
                <span className="text-2xl sm:text-[26px] font-semibold tracking-tight text-white">
                  8.05 CGPA
                </span>
                <span className="text-xs sm:text-sm text-neutral-400">
                  / Class of 2026 · Azure AZ-900
                </span>
              </div>
            </div>

            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
              <ul className="space-y-3.5 mb-8">
                {EDUCATION_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#3F3F46]">
                    <CheckCircle2 className="w-4 h-4 text-[#141414] shrink-0 mt-0.5 stroke-[1.8]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#141414] text-white px-5 py-3 text-sm font-medium shadow-[0_4px_14px_rgba(0,0,0,0.14)] hover:bg-[#222222] hover:-translate-y-0.5 transition-all"
                >
                  <FileDown className="w-4 h-4" />
                  <span>Download Resume</span>
                </a>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="inline-flex items-center gap-2 rounded-xl bg-white text-[#141414] border border-[#E5E5E5] px-5 py-3 text-sm font-medium shadow-[0_2px_10px_rgba(0,0,0,0.04)] hover:bg-gray-50 hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  <span>Send Message</span>
                  <Send className="w-4 h-4 text-[#3B82F6]" />
                </button>
              </div>
            </div>
          </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
