import { useState } from 'react'
import { Linkedin, Minus, Plus, Send } from 'lucide-react'
import { FAQS, PROFILE } from '../data/projects'
import Reveal from './Reveal'

export default function FaqSection({ onOpenContact }) {
  const [openIndex, setOpenIndex] = useState(0)

  const toggleIndex = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx))
  }

  return (
    <section id="faq" className="py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-center text-[#141414] mb-12 sm:mb-14">
            All your questions, Answered.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Sticky Avatar & Direct Contact Card */}
          <Reveal delay={0} className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="rounded-3xl bg-white border border-[#EAEAEA] p-3 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
              <div className="rounded-2xl border border-dashed border-gray-300 bg-[#FAFAFA]/60 p-6">
                {/* Avatar + Plus Icon Row */}
                <div className="flex items-center gap-3 mb-5">
                  <img
                    src="/images/profile.png"
                    alt="Shaik Sohel"
                    decoding="async"
                    className="w-14 h-14 rounded-2xl object-cover object-top border border-gray-200 shadow-sm shrink-0"
                  />
                  <div className="h-9 w-px bg-[#E5E5E5]" aria-hidden="true" />
                  <div className="w-14 h-14 rounded-2xl bg-white border border-[#EAEAEA] flex items-center justify-center text-[#71717A] shadow-xs shrink-0">
                    <Plus className="w-5 h-5" />
                  </div>
                </div>

                <p className="text-lg font-medium tracking-tight text-[#141414] leading-snug mb-6">
                  FAQs can only do so much.{' '}
                  <span className="text-[#8E8E93]">For the rest, there&apos;s me.</span>
                </p>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={onOpenContact}
                    className="flex-1 inline-flex items-center justify-center rounded-xl bg-[#141414] text-white px-4 py-3 text-sm font-medium shadow-[0_4px_14px_rgba(0,0,0,0.14)] hover:bg-[#222222] hover:-translate-y-0.5 transition-all cursor-pointer"
                  >
                    Contact Me
                  </button>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Connect on LinkedIn"
                    title="LinkedIn — shaiksohel553"
                    className="w-11 h-11 rounded-xl bg-white border border-[#E5E5E5] shadow-[0_2px_10px_rgba(0,0,0,0.04)] flex items-center justify-center text-[#0A66C2] hover:bg-blue-50/40 hover:-translate-y-0.5 transition-all shrink-0"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    aria-label="Open in mail app"
                    title="Open in mail app"
                    className="w-11 h-11 rounded-xl bg-white border border-[#E5E5E5] shadow-[0_2px_10px_rgba(0,0,0,0.04)] flex items-center justify-center text-[#3B82F6] hover:bg-blue-50/40 hover:-translate-y-0.5 transition-all shrink-0"
                  >
                    <Send className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Smooth Accordion Stack */}
          <div className="lg:col-span-7 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx
              return (
                <Reveal key={item.question} delay={Math.min(idx * 40, 120)}>
                <div
                  className="rounded-2xl bg-white border border-[#EAEAEA] shadow-[0_2px_10px_rgba(0,0,0,0.02)] overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => toggleIndex(idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left cursor-pointer"
                  >
                    <span className="text-sm sm:text-[15px] font-semibold text-[#141414]">
                      {item.question}
                    </span>
                    <span className="w-7 h-7 rounded-lg bg-[#F7F7F7] border border-[#EAEAEA] flex items-center justify-center text-[#52525B] shrink-0">
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </button>

                  {/* Smooth CSS grid-row accordion */}
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 sm:px-6 pb-5 text-sm text-[#71717A] leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
