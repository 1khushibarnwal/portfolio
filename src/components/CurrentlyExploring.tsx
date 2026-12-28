import { motion } from 'framer-motion';
import { LEARNING_AREAS } from '../data/portfolio';

export default function CurrentlyExploring() {
  return (
    <section
      id="learning"
      className="scroll-mt-16 border-b border-white/[0.06] bg-[#09090B] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#818CF8]">Currently Exploring</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl">
              What I’m Learning
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#A1A1AA]">
            An honest snapshot of my ongoing study — subjects I am actively strengthening rather than claiming as finished mastery.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {LEARNING_AREAS.map((area, idx) => (
            <motion.div
              key={area.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#111114] p-6 transition-colors hover:border-white/[0.16]"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono text-xs text-[#818CF8] tabular-nums">
                    {area.index}
                  </span>
                  <span className="text-xs font-medium text-[#71717A]">{area.focusLabel}</span>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-[#F4F4F5]">
                  {area.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.7] text-[#A1A1AA]">
                  {area.description}
                </p>
              </div>

              <div className="mt-6 border-t border-white/[0.07] pt-4 text-xs leading-[1.8] text-[#D4D4D8]">
                {area.topics.map((topic, tIdx) => (
                  <span key={topic}>
                    <span>{topic}</span>
                    {tIdx < area.topics.length - 1 && (
                      <span aria-hidden="true" className="mx-2 text-[#52525B]">·</span>
                    )}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
