import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Download, FileText, Mail, X } from 'lucide-react';
import { PROFILE, RESUME_CONFIG, SOCIAL_LINKS } from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [status, setStatus] = useState<'checking' | 'available' | 'missing'>('checking');

  useEffect(() => {
    if (!open) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);

    let cancelled = false;
    setStatus('checking');

    async function checkResumeAsset() {
      try {
        const res = await fetch(RESUME_CONFIG.url, { method: 'HEAD' });
        const contentType = res.headers.get('content-type') || '';
        if (!cancelled) {
          if (res.ok && contentType.toLowerCase().includes('pdf')) {
            setStatus('available');
          } else {
            setStatus('missing');
          }
        }
      } catch {
        if (!cancelled) setStatus('missing');
      }
    }

    checkResumeAsset();

    return () => {
      cancelled = true;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={`flex w-full flex-col overflow-hidden rounded-xl border border-white/[0.12] bg-[#111114] ${
              status === 'available' ? 'h-[86vh] max-w-4xl' : 'max-w-lg'
            }`}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-6 py-4">
              <div className="flex items-center gap-2.5 min-w-0">
                <FileText className="h-4 w-4 shrink-0 text-[#818CF8]" aria-hidden="true" />
                <h2
                  id="resume-modal-title"
                  className="truncate font-display text-base font-semibold text-[#FAFAFA]"
                >
                  {PROFILE.name} — Resume
                </h2>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {status === 'available' && (
                  <>
                    <a
                      href={RESUME_CONFIG.url}
                      download={RESUME_CONFIG.fileName}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#F4F4F5] px-3 py-1.5 text-xs font-semibold text-[#09090B] hover:bg-white transition-colors"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Download</span>
                    </a>
                    <a
                      href={RESUME_CONFIG.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1 rounded-lg border border-white/[0.14] px-3 py-1.5 text-xs font-medium text-[#F4F4F5] hover:bg-white/[0.06] transition-colors"
                    >
                      <span>Open</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume dialog"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.1] text-[#A1A1AA] hover:bg-white/[0.06] hover:text-white transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {status === 'checking' && (
              <div className="px-6 py-12 text-center text-sm text-[#A1A1AA]">
                Checking resume file availability...
              </div>
            )}

            {status === 'available' && (
              <iframe
                src={RESUME_CONFIG.url}
                title={`${PROFILE.name} Resume PDF`}
                className="h-full w-full flex-1 bg-[#09090B]"
              />
            )}

            {status === 'missing' && (
              <div className="p-6 sm:p-7">
                <p className="text-sm font-medium text-[#FAFAFA]">
                  Latest resume PDF will be available soon.
                </p>
                <p className="mt-2.5 text-sm leading-[1.65] text-[#A1A1AA]">
                  I tailor my resume separately for specific internship and fellowship roles rather than publishing a static copy here. You can request the latest version directly by email or explore my verified profiles below.
                </p>

                <div className="mt-5 rounded-lg border border-white/[0.07] bg-[#0B0B0E] p-4 text-xs leading-relaxed text-[#A1A1AA]">
                  <p className="font-medium text-[#E4E4E7]">Quick Snapshot</p>
                  <p className="mt-1.5">
                    {PROFILE.education.degree}, {PROFILE.education.institution} ({PROFILE.education.period}) · CGPA {PROFILE.education.cgpa}
                  </p>
                  <p className="mt-1">
                    Core Focus: Node.js, Express.js, React, Next.js, MongoDB, Redis, JWT, Zod, Vitest
                  </p>
                  <p className="mt-1">
                    Problem Solving: {PROFILE.leetcodeSolved.total} LeetCode problems solved in {PROFILE.leetcodeSolved.language} ({PROFILE.leetcodeSolved.mediumHard} Medium/Hard)
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}?subject=Resume%20Request%20%E2%80%94%20Khushi%20Barnwal`}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#F4F4F5] px-4 py-2 text-xs font-semibold text-[#09090B] hover:bg-white transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Request Resume via Email</span>
                  </a>
                  {SOCIAL_LINKS.filter((l) => l.id === 'linkedin' || l.id === 'github').map((link) => (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1 rounded-lg border border-white/[0.14] px-3.5 py-2 text-xs font-medium text-[#F4F4F5] hover:bg-white/[0.06] transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#71717A]" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
