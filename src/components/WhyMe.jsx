import { CloudCog, Compass, Layers3 } from 'lucide-react'
import Reveal from './Reveal'

const VALUE_PROPS = [
  {
    title: 'End-to-End Ownership',
    description:
      'From PostgreSQL schemas and Spring Boot REST APIs to responsive React interfaces and CI/CD deployment.',
    icon: Compass,
    iconColor: 'text-amber-500',
  },
  {
    title: 'Clean Architecture',
    description:
      'Predictable MVC layering, clear API contracts, and maintainable JavaScript/React components.',
    icon: Layers3,
    iconColor: 'text-[#22C55E]',
  },
  {
    title: 'Cloud & DevOps Ready',
    description:
      'Experienced with Docker, Linux, environment configs, log diagnostics, and live deployments on Vercel & Render.',
    icon: CloudCog,
    iconColor: 'text-purple-500',
  },
]

export default function WhyMe() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-center text-[#141414] mb-12 sm:mb-14">
            Why me?
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E6E6E6]">
          {VALUE_PROPS.map((item, idx) => {
            const Icon = item.icon
            return (
              <Reveal
                key={item.title}
                delay={idx * 50}
                className="px-6 py-8 md:py-4 text-center flex flex-col items-center"
              >
                <div className="w-12 h-12 rounded-xl bg-white border border-[#EAEAEA] shadow-[0_3px_12px_rgba(0,0,0,0.04)] icon-tile-hatch flex items-center justify-center mb-5">
                  <Icon className={`w-5 h-5 stroke-[1.8] ${item.iconColor}`} />
                </div>

                <h3 className="text-lg font-semibold tracking-tight text-[#141414] mb-2.5">
                  {item.title}
                </h3>

                <p className="text-sm text-[#71717A] leading-relaxed max-w-xs">
                  {item.description}
                </p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
