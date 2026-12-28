import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import { ABOUT_PARAGRAPHS, ABOUT_PRINCIPLES, PROFILE } from '../data/portfolio';

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-16 border-b border-white/[0.06] bg-[#09090B] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Section title & factual education summary */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-sm font-medium text-[#818CF8]">About</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl">
              Curious about how systems work end to end.
            </h2>

            <div className="mt-10 rounded-xl border border-white/[0.08] bg-[#111114] p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#71717A]">Education</p>
                  <h3 className="mt-1.5 text-base font-semibold text-[#F4F4F5]">
                    {PROFILE.education.institution}
                  </h3>
                  <p className="mt-1 text-sm text-[#A1A1AA]">{PROFILE.education.degree}</p>
                </div>
                <GraduationCap className="h-5 w-5 shrink-0 text-[#818CF8]" aria-hidden="true" />
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-white/[0.07] pt-4 text-xs text-[#A1A1AA] tabular-nums">
                <span>{PROFILE.education.period}</span>
                <span aria-hidden="true" className="text-[#52525B]">·</span>
                <span className="font-medium text-[#F4F4F5]">CGPA {PROFILE.education.cgpa}</span>
                <span aria-hidden="true" className="text-[#52525B]">·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-[#71717A]" aria-hidden="true" />
                  {PROFILE.education.location}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right column: Grounded narrative & engineering principles */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="space-y-5 text-[15.5px] leading-[1.75] text-[#D4D4D8]">
              {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                <p key={index} className="max-w-[65ch]">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-8 sm:grid-cols-3">
              {ABOUT_PRINCIPLES.map((principle) => (
                <div key={principle.title}>
                  <h3 className="text-sm font-semibold text-[#F4F4F5]">{principle.title}</h3>
                  <p className="mt-2 text-sm leading-[1.6] text-[#A1A1AA]">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
