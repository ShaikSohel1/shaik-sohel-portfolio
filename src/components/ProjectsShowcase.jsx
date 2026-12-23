import { ArrowUpRight, CheckCircle2, ExternalLink, Github } from 'lucide-react'
import { PROJECTS } from '../data/projects'
import Reveal from './Reveal'

export default function ProjectsShowcase() {
  return (
    <section id="projects" className="py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#141414]">
              My Projects
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#71717A]">
              Three full-stack systems engineered with Java, Spring Boot, React, and PostgreSQL.
            </p>
          </div>
        </Reveal>

        {/* Stacked Window Cards */}
        <div className="space-y-12">
          {PROJECTS.map((project, index) => (
            <Reveal key={project.id} delay={index * 50}>
              <div id={`project-${project.id}`} className="relative pt-3">
                {/* Subtle stacked sheet layer behind card (mirrors Work Samples screenshot) */}
                <div
                  aria-hidden="true"
                  className="mx-4 sm:mx-8 h-4 rounded-t-2xl bg-white/70 border border-b-0 border-[#EAEAEA]"
                />

                <article className="rounded-3xl bg-white border border-[#EAEAEA] p-4 sm:p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-1 transition-transform duration-300">
                  {/* Window Header */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[#F2F2F2]">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#F4F4F5] border border-[#E6E6E6] text-xs font-semibold text-[#141414]">
                        0{index + 1}
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-[#141414]">
                            {project.name}
                          </h3>
                          <span className="rounded-full bg-[#F4F4F5] border border-[#E8E8E8] px-2.5 py-0.5 text-[11px] font-medium text-[#52525B]">
                            {project.category}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#8E8E93]">{project.subtitle}</p>
                      </div>
                    </div>

                    {/* Action Links */}
                    <div className="flex items-center gap-2.5">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#141414] text-white px-3.5 py-2 text-xs sm:text-sm font-medium shadow-[0_2px_10px_rgba(0,0,0,0.12)] hover:bg-[#242424] hover:-translate-y-0.5 transition-all"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-white text-[#141414] border border-[#E5E5E5] px-3.5 py-2 text-xs sm:text-sm font-medium shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:bg-gray-50 hover:-translate-y-0.5 transition-all"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                        <ExternalLink className="w-3 h-3 text-[#8E8E93]" />
                      </a>
                    </div>
                  </div>

                  {/* Compact Screenshot + Architecture Details */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    {/* Left: Small Browser-Framed Screenshot */}
                    <div className="lg:col-span-5">
                      <div className="rounded-2xl border border-[#EAEAEA] bg-[#FAFAFA] overflow-hidden">
                        <div className="flex items-center justify-between px-3 py-1.5 bg-white border-b border-[#EAEAEA]">
                          <div className="flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-[#E4E4E7]" />
                            <span className="w-2 h-2 rounded-full bg-[#E4E4E7]" />
                            <span className="w-2 h-2 rounded-full bg-[#E4E4E7]" />
                          </div>
                          <span className="text-[10px] font-medium text-[#8E8E93] truncate mx-2">
                            {project.domain}
                          </span>
                          <span className="w-4" aria-hidden="true" />
                        </div>
                        <div className="aspect-[16/10] w-full overflow-hidden bg-white">
                          <img
                            src={project.image}
                            alt={`${project.name} — ${project.subtitle}`}
                            decoding="async"
                            className="w-full h-full object-contain object-top"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Right: Architecture Summary, Highlights & Tech Stack */}
                    <div className="lg:col-span-7 space-y-4">
                      <p className="text-sm sm:text-[15px] text-[#52525B] leading-relaxed">
                        {project.summary}
                      </p>
                      <ul className="space-y-2">
                        {project.highlights.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-[#141414]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-2">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#8E8E93] mb-2">
                          Tech Stack
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-xl bg-[#F7F7F7] border border-[#E8E8E8] px-3 py-1 text-xs font-medium text-[#141414]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
