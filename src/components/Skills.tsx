import { motion } from 'framer-motion';
import { SKILL_GROUPS, SkillGroup } from '../data/portfolio';

function renderSkillList(skills: string[]) {
  return (
    <p className="mt-4 text-[14px] leading-[1.85] text-[#E4E4E7]">
      {skills.map((skill, idx) => (
        <span key={skill}>
          <span className="font-medium text-[#F4F4F5]">{skill}</span>
          {idx < skills.length - 1 && (
            <span aria-hidden="true" className="mx-2 text-[#52525B]">·</span>
          )}
        </span>
      ))}
    </p>
  );
}

function SkillCard({ group, className = '' }: { group: SkillGroup; className?: string }) {
  const isPrimary = group.scope === 'primary';
  const isStudying = group.scope === 'studying';

  return (
    <div
      className={`flex flex-col justify-between rounded-xl border p-6 transition-colors ${
        isPrimary
          ? 'border-white/[0.11] bg-[#111114] hover:border-white/[0.18]'
          : isStudying
          ? 'border-white/[0.08] bg-[#0D0D10]'
          : 'border-white/[0.07] bg-[#0F0F12] hover:border-white/[0.14]'
      } ${className}`}
    >
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-[#F4F4F5]">
            {group.title}
          </h3>
          <span
            className={`text-xs font-medium ${
              group.scope === 'primary'
                ? 'text-[#818CF8]'
                : group.scope === 'emerging'
                ? 'text-[#A5B4FC]'
                : 'text-[#71717A]'
            }`}
          >
            {group.scopeLabel}
          </span>
        </div>
        <p className="mt-2 text-sm leading-[1.6] text-[#A1A1AA]">{group.description}</p>
      </div>

      {renderSkillList(group.skills)}
    </div>
  );
}

export default function Skills() {
  const primary = SKILL_GROUPS.filter((g) => g.scope === 'primary');
  const supporting = SKILL_GROUPS.filter((g) => g.scope === 'supporting');
  const aiLlm = SKILL_GROUPS.find((g) => g.id === 'ai-llm');
  const web3 = SKILL_GROUPS.find((g) => g.id === 'web3');
  const cs = SKILL_GROUPS.find((g) => g.id === 'cs-fundamentals');

  return (
    <section
      id="skills"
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
            <p className="text-sm font-medium text-[#818CF8]">Technical Skills</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl">
              Grounded in backend & full-stack engineering.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#A1A1AA]">
            Organized by hands-on usage rather than arbitrary ratings — clearly separating active core stack, emerging interests, earlier Web3 exploration, and ongoing CS study.
          </p>
        </motion.div>

        {/* Tier 1: Core Backend, Frontend, Databases, Auth (strongest visual prominence) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          {primary.map((group) => (
            <SkillCard key={group.id} group={group} />
          ))}
        </motion.div>

        {/* Tier 2: Languages, Tools, AI/LLM (emerging), Web3 (previous, smaller) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12"
        >
          {supporting[0] && (
            <SkillCard group={supporting[0]} className="lg:col-span-5" />
          )}
          {supporting[1] && (
            <SkillCard group={supporting[1]} className="lg:col-span-7" />
          )}
          {aiLlm && (
            <SkillCard group={aiLlm} className="lg:col-span-7" />
          )}
          {web3 && (
            <SkillCard group={web3} className="lg:col-span-5" />
          )}
        </motion.div>

        {/* Tier 3: CS Fundamentals (distinct horizontal study bar) */}
        {cs && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5"
          >
            <div className="flex flex-col justify-between gap-5 rounded-xl border border-white/[0.08] bg-[#0D0D10] p-6 lg:flex-row lg:items-center lg:gap-10">
              <div className="lg:max-w-sm">
                <div className="flex items-baseline gap-3">
                  <h3 className="font-display text-base font-semibold text-[#F4F4F5]">
                    {cs.title}
                  </h3>
                  <span className="text-xs font-medium text-[#71717A]">{cs.scopeLabel}</span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">{cs.description}</p>
              </div>
              <div className="flex-1 text-sm leading-[1.85] text-[#D4D4D8] lg:text-right">
                {cs.skills.map((skill, idx) => (
                  <span key={skill}>
                    <span className="font-medium text-[#E4E4E7]">{skill}</span>
                    {idx < cs.skills.length - 1 && (
                      <span aria-hidden="true" className="mx-2 text-[#52525B]">·</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
