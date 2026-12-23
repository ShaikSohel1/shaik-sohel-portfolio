import { Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { PROFILE } from '../data/projects'
import Reveal from './Reveal'

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-[#EAEAEA] bg-white/70 mt-8">
      <Reveal>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#71717A]">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-2">
          <span className="font-medium text-[#141414]">&copy; 2026 {PROFILE.name}</span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#8E8E93]" />
            {PROFILE.location}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#141414] transition-colors"
          >
            <Github className="w-4 h-4" />
            <span>{PROFILE.githubHandle}</span>
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#141414] transition-colors"
          >
            <Linkedin className="w-4 h-4 text-[#0A66C2]" />
            <span>LinkedIn</span>
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 hover:text-[#141414] transition-colors"
          >
            <Mail className="w-4 h-4 text-[#3B82F6]" />
            <span>{PROFILE.email}</span>
          </a>
        </div>
      </div>
      </Reveal>
    </footer>
  )
}
