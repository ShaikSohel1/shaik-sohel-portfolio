import { Box, Braces, Cloud, Database, Terminal, Wind } from 'lucide-react'
import Reveal from './Reveal'

function InlineBadge({ icon: Icon, label }) {
  return (
    <span className="inline-flex items-center gap-1.5 align-baseline mx-0.5">
      <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-[#141414] stroke-[1.8] inline-block translate-y-[-1px]" />
      <span>{label}</span>
    </span>
  )
}

export default function AboutStatement() {
  return (
    <section id="about" className="py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <Reveal>
          <p className="text-2xl sm:text-3xl md:text-[34px] font-semibold tracking-tight leading-[1.38] text-[#1C1C1C]">
            I&apos;m a Full Stack Engineer focused on building applications that are as{' '}
            <span className="text-[#141414]">reliable</span> as they are{' '}
            <span className="text-[#141414]">clean</span>.
          </p>
        </Reveal>

        <Reveal delay={80}>
          <p className="mt-7 text-2xl sm:text-3xl md:text-[34px] font-semibold tracking-tight leading-[1.38] text-[#1C1C1C]">
            I architect REST APIs and backends with{' '}
            <InlineBadge icon={Terminal} label="Java," />{' '}
            <span className="text-[#141414]">Spring Boot,</span> and{' '}
            <InlineBadge icon={Database} label="PostgreSQL," /> and craft responsive
            frontends with <InlineBadge icon={Braces} label="React," />{' '}
            <span className="text-[#141414]">JavaScript,</span> and{' '}
            <InlineBadge icon={Wind} label="Tailwind CSS" /> — deployed with{' '}
            <InlineBadge icon={Box} label="Docker," />{' '}
            <span className="text-[#141414]">GitHub Actions,</span> and{' '}
            <InlineBadge icon={Cloud} label="Supabase." />
          </p>
        </Reveal>
      </div>
    </section>
  )
}
