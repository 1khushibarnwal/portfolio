import { ArrowUp, Code2, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolio';

const FOOTER_ICONS = {
  github: Github,
  linkedin: Linkedin,
  leetcode: Code2,
  email: Mail,
};

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#09090B]">
      <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-md">
            <p className="font-display text-lg font-semibold text-[#F4F4F5]">
              {PROFILE.name}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">{PROFILE.tagline}</p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="mt-3 inline-block text-sm text-[#A5B4FC] hover:text-white transition-colors"
            >
              {PROFILE.email}
            </a>
          </div>

          <div className="flex flex-col items-start gap-5 md:items-end">
            <div className="flex flex-wrap items-center gap-5">
              {SOCIAL_LINKS.filter((link) => link.id !== 'email').map((link) => {
                const Icon = FOOTER_ICONS[link.id];
                return (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 text-sm text-[#A1A1AA] hover:text-[#F4F4F5] transition-colors"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{link.label}</span>
                  </a>
                );
              })}
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A1AA] hover:text-[#F4F4F5] transition-colors"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-white/[0.06] pt-6 text-xs text-[#71717A] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </p>
          <p>{PROFILE.location}</p>
        </div>
      </div>
    </footer>
  );
}
