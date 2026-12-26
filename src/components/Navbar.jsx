import { useEffect, useState } from 'react'
import { ChevronRight, Github, Linkedin, Send, Terminal } from 'lucide-react'
import { PROFILE } from '../data/projects'

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar({ onOpenContact }) {
  const [activeId, setActiveId] = useState('home')

  useEffect(() => {
    const sections = NAV_LINKS.map((item) => document.getElementById(item.id)).filter(Boolean)
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0.01,
      }
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="sticky top-4 z-50 flex flex-col items-center px-4 pointer-events-none">
      {/* Main Floating Pill Navbar */}
      <nav
        aria-label="Primary"
        className="pointer-events-auto flex items-center gap-1 sm:gap-2 rounded-2xl bg-[#FAFAFA]/95 border border-[#E8E8E8] p-1.5 shadow-[0_4px_24px_rgba(0,0,0,0.06)] max-w-full overflow-x-auto no-scrollbar"
      >
        <div className="flex items-center gap-0.5 sm:gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setActiveId(link.id)}
                className={`px-3 sm:px-4 py-1.5 rounded-xl text-[13px] sm:text-sm font-medium whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 ${
                  isActive
                    ? 'bg-white text-[#141414] shadow-[0_1px_4px_rgba(0,0,0,0.08)] border border-[#EBEBEB]'
                    : 'text-[#6E6E73] hover:text-[#141414] border border-transparent'
                }`}
              >
                {link.label}
              </a>
            )
          })}
        </div>

        <div className="h-5 w-px bg-[#E5E5E5] mx-1 hidden sm:block" aria-hidden="true" />

        {/* Right Compact Icon Buttons */}
        <div className="flex items-center gap-1.5 pl-1">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            title="GitHub — ShaikSohel1"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white border border-[#E8E8E8] shadow-[0_1px_3px_rgba(0,0,0,0.04)] flex items-center justify-center text-[#141414] hover:bg-gray-50 hover:-translate-y-0.5 transition-all"
          >
            <Github className="w-4 h-4 stroke-[1.8]" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            title="LinkedIn — shaiksohel553"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white border border-[#E8E8E8] shadow-[0_1px_3px_rgba(0,0,0,0.04)] flex items-center justify-center text-[#0A66C2] hover:bg-blue-50/40 hover:-translate-y-0.5 transition-all"
          >
            <Linkedin className="w-4 h-4 stroke-[1.8]" />
          </a>
          <button
            type="button"
            onClick={onOpenContact}
            aria-label="Send Message"
            title="Send a Message"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white border border-[#E8E8E8] shadow-[0_1px_3px_rgba(0,0,0,0.04)] flex items-center justify-center text-[#3B82F6] hover:bg-blue-50/40 hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <Send className="w-4 h-4 stroke-[1.8]" />
          </button>
        </div>
      </nav>

      {/* Sub-banner Announcement Strip */}
      <a
        href="#projects"
        className="pointer-events-auto mt-2 inline-flex items-center gap-2 rounded-xl bg-[#F4F4F5]/95 border border-[#E6E6E6] px-3.5 py-1.5 text-xs sm:text-[13px] text-[#8E8E93] shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:border-[#D4D4D8] transition-colors group"
      >
        <Terminal className="w-3.5 h-3.5 text-[#71717A] shrink-0" />
        <span>
          From idea to deployed{' '}
          <span className="font-medium text-[#141414]">full-stack systems.</span>
        </span>
        <span className="inline-flex items-center gap-0.5 font-semibold text-[#141414] pl-1 group-hover:translate-x-0.5 transition-transform">
          Projects
          <ChevronRight className="w-3.5 h-3.5" />
        </span>
      </a>
    </header>
  )
}
