import { motion } from 'framer-motion';
import { JOURNEY_MILESTONES } from '../data/portfolio';

export default function Journey() {
  return (
    <section
      id="journey"
      className="scroll-mt-16 border-b border-white/[0.06] bg-[#09090B] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-sm font-medium text-[#818CF8]">Timeline</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl">
            Engineering Journey
          </h2>
          <p className="mt-3 text-[15px] leading-[1.7] text-[#A1A1AA]">
            Independent projects, technical exploration, and continuous study — with room ahead for open-source collaboration, fellowships, and engineering internships.
          </p>
        </motion.div>

        <div className="mt-12 divide-y divide-white/[0.07] border-t border-b border-white/[0.07]">
          {JOURNEY_MILESTONES.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className={`grid grid-cols-1 gap-4 py-7 lg:grid-cols-12 lg:gap-8 ${
                item.type === 'horizon' ? 'opacity-90' : ''
              }`}
            >
              <div className="lg:col-span-3">
                <p className="font-mono text-xs font-medium text-[#A1A1AA] tabular-nums">
                  {item.period}
                </p>
                <p
                  className={`mt-1 text-xs font-medium ${
                    item.type === 'horizon'
                      ? 'text-[#A5B4FC]'
                      : item.type === 'ongoing'
                      ? 'text-[#818CF8]'
                      : 'text-[#71717A]'
                  }`}
                >
                  {item.type === 'horizon'
                    ? 'Open chapter'
                    : item.type === 'ongoing'
                    ? 'Active'
                    : 'Built'}
                </p>
              </div>

              <div className="lg:col-span-9">
                <h3 className="font-display text-lg font-semibold text-[#F4F4F5]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#A1A1AA]">{item.context}</p>
                <p className="mt-2.5 max-w-[68ch] text-sm leading-[1.7] text-[#D4D4D8]">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
