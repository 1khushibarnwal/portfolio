import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Code2, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolio';

const ICONS = {
  github: Github,
  linkedin: Linkedin,
  leetcode: Code2,
  email: Mail,
};

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback: open mail client if clipboard is blocked
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 bg-[#09090B] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-12 rounded-2xl border border-white/[0.1] bg-[#111114] p-8 sm:p-10 lg:grid-cols-12 lg:items-center lg:p-12"
        >
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#818CF8]">Contact</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl">
              Let’s talk engineering.
            </h2>
            <p className="mt-4 max-w-[54ch] text-base leading-[1.7] text-[#A1A1AA]">
              {PROFILE.contactCta}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#F4F4F5] px-5 py-3 text-sm font-semibold text-[#09090B] hover:bg-white transition-colors whitespace-nowrap"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send an Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.14] bg-white/[0.02] px-4 py-3 text-sm font-medium text-[#F4F4F5] hover:border-white/[0.28] hover:bg-white/[0.06] transition-colors whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#818CF8]" aria-hidden="true" />
                    <span>Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#A1A1AA]" aria-hidden="true" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="border-t border-white/[0.08] pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <p className="text-xs font-medium text-[#71717A]">Find me online</p>
            <ul className="mt-4 divide-y divide-white/[0.07]">
              {SOCIAL_LINKS.map((link) => {
                const Icon = ICONS[link.id];
                return (
                  <li key={link.id}>
                    <a
                      href={link.url}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noreferrer noopener' : undefined}
                      className="group flex items-center justify-between gap-4 py-3.5 text-sm transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Icon
                          className="h-4 w-4 shrink-0 text-[#818CF8]"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <div className="font-medium text-[#F4F4F5] group-hover:text-white">
                            {link.label}
                          </div>
                          <div className="truncate text-xs text-[#71717A]">{link.handle}</div>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#52525B] group-hover:text-[#F4F4F5] transition-colors"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
