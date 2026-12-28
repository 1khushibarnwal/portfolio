import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Layers, Server, Database, Sparkles } from 'lucide-react';
import {
  HERO_ARCHITECTURE_LAYERS,
  HERO_HIGHLIGHTS,
  PROFILE,
  SOCIAL_LINKS,
} from '../data/portfolio';

const LAYER_ICONS = {
  client: Layers,
  api: Server,
  data: Database,
  llm: Sparkles,
};

export default function Hero() {
  const [selectedLayerId, setSelectedLayerId] = useState<string>('api');
  const selectedLayer =
    HERO_ARCHITECTURE_LAYERS.find((layer) => layer.id === selectedLayerId) ??
    HERO_ARCHITECTURE_LAYERS[0];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/[0.06] bg-[#09090B]"
    >
      {/* Subtle architectural grid & soft radial depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 engineering-grid engineering-grid-mask opacity-90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[12%] h-[420px] w-[520px] rounded-full bg-[#6366F1]/[0.11] blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-6 pt-16 pb-14 lg:px-8 lg:pt-24 lg:pb-16">
        {/* Balanced split-screen hero */}
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Typography-driven positioning */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <p className="text-sm font-medium text-[#A1A1AA]">
                <span>{PROFILE.primaryIdentity}</span>
                <span aria-hidden="true" className="mx-2 text-[#52525B]">·</span>
                <span className="text-[#D4D4D8]">{PROFILE.location}</span>
              </p>

              <h1 className="mt-6 font-display text-[clamp(2.35rem,4.4vw,3.9rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#FAFAFA]">
                {PROFILE.headline}
              </h1>

              <p className="mt-6 max-w-[58ch] text-base leading-[1.7] text-[#A1A1AA] sm:text-[17px]">
                {PROFILE.heroDescription}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollToSection('projects')}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#F4F4F5] px-5 py-3 text-sm font-semibold text-[#09090B] hover:bg-white transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore My Work</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/[0.14] bg-white/[0.02] px-5 py-3 text-sm font-medium text-[#F4F4F5] hover:border-white/[0.28] hover:bg-white/[0.06] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Let’s Connect</span>
                </button>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.07] pt-5 text-sm text-[#A1A1AA]">
              {SOCIAL_LINKS.filter((link) => link.id !== 'email').map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1 hover:text-[#F4F4F5] transition-colors whitespace-nowrap"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#71717A]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right column: Interactive engineering stack diagram */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#111114] p-6 lg:col-span-5"
          >
            <div className="flex items-baseline justify-between gap-4 border-b border-white/[0.07] pb-4">
              <div>
                <h2 className="text-sm font-semibold text-[#F4F4F5]">
                  How I approach full-stack systems
                </h2>
                <p className="mt-1 text-xs text-[#71717A]">
                  Select a layer to inspect implementation notes
                </p>
              </div>
              <span className="font-mono text-[11px] text-[#71717A] tabular-nums">
                4 layers
              </span>
            </div>

            <div className="my-5 flex flex-col">
              {HERO_ARCHITECTURE_LAYERS.map((layer, index) => {
                const Icon = LAYER_ICONS[layer.id as keyof typeof LAYER_ICONS];
                const isSelected = layer.id === selectedLayerId;
                return (
                  <div key={layer.id} className="relative">
                    <button
                      type="button"
                      onClick={() => setSelectedLayerId(layer.id)}
                      className={`group flex w-full items-center justify-between gap-3 rounded-lg px-3.5 py-3 text-left transition-colors ${
                        isSelected
                          ? 'bg-[#6366F1]/[0.14] text-white'
                          : 'text-[#D4D4D8] hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`font-mono text-xs tabular-nums ${
                            isSelected ? 'text-[#818CF8]' : 'text-[#71717A]'
                          }`}
                        >
                          {layer.step}
                        </span>
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            isSelected ? 'text-[#818CF8]' : 'text-[#71717A] group-hover:text-[#A1A1AA]'
                          }`}
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium">{layer.title}</div>
                          <div className="truncate font-mono text-[11px] text-[#71717A]">
                            {layer.stack}
                          </div>
                        </div>
                      </div>
                      <span
                        className={`text-xs transition-opacity shrink-0 ${
                          isSelected ? 'text-[#A5B4FC] opacity-100' : 'opacity-0 group-hover:opacity-60'
                        }`}
                      >
                        Inspect
                      </span>
                    </button>
                    {index < HERO_ARCHITECTURE_LAYERS.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="ml-[30px] h-2.5 w-px bg-white/[0.08]"
                      />
                    )}
                  </div>
                );
              })}
            </div>

            <div className="border-t border-white/[0.07] pt-4">
              <p className="text-xs font-medium text-[#A5B4FC]">{selectedLayer.example}</p>
              <p className="mt-1.5 text-[13px] leading-[1.6] text-[#A1A1AA]">
                {selectedLayer.note}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Full-width factual highlights row below split */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-white/[0.08] pt-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {HERO_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="min-w-0">
              <p className="text-xs font-medium text-[#71717A]">{item.label}</p>
              <p className="mt-1 font-display text-[17px] font-semibold tracking-tight text-[#F4F4F5] tabular-nums">
                {item.value}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">{item.detail}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
