import { ProjectItem } from '../data/portfolio';

export function ProjectVisual({ type }: { type: ProjectItem['visualType'] }) {
  if (type === 'jdready') {
    return (
      <div className="relative h-full min-h-[240px] w-full overflow-hidden rounded-lg border border-white/[0.07] bg-[#0B0B0E] p-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 engineering-grid opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 right-4 h-36 w-56 rounded-full bg-[#6366F1]/[0.14] blur-[60px]"
        />

        <div className="relative flex h-full flex-col justify-between gap-5">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
            <span className="text-xs font-medium text-[#E4E4E7]">
              Multi-Sample Evaluation Pipeline
            </span>
            <span className="font-mono text-[11px] text-[#818CF8]">Groq · Median of 3</span>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {['Sample A', 'Sample B', 'Sample C'].map((sample, idx) => (
              <div
                key={sample}
                className="rounded-md border border-white/[0.07] bg-[#131317] p-3"
              >
                <div className="font-mono text-[10px] text-[#71717A]">Run 0{idx + 1}</div>
                <div className="mt-1 text-xs font-medium text-[#F4F4F5]">{sample}</div>
                <div className="mt-2.5 space-y-1.5" aria-hidden="true">
                  <div className="h-1.5 w-full rounded bg-white/[0.07]" />
                  <div
                    className={`h-1.5 rounded bg-[#6366F1]/45 ${
                      idx === 0 ? 'w-4/5' : idx === 1 ? 'w-3/5' : 'w-2/3'
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between gap-3 rounded-md border border-[#6366F1]/25 bg-[#6366F1]/[0.07] px-3.5 py-2.5">
            <div className="min-w-0">
              <div className="text-xs font-medium text-[#F4F4F5]">
                Median Aggregation & Fault Fallback
              </div>
              <div className="mt-0.5 text-[11px] text-[#A1A1AA]">
                Limits outlier variance · Cached in MongoDB by user, resume & JD
              </div>
            </div>
            <span className="font-mono text-[11px] font-medium text-[#A5B4FC] shrink-0">
              22 APIs
            </span>
          </div>

          <div className="flex items-center justify-between border-t border-white/[0.06] pt-3 font-mono text-[11px] text-[#71717A] tabular-nums">
            <span>PDF/DOCX parsing · ATS export</span>
            <span>32 Vitest tests · CI</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'scribly') {
    return (
      <div className="relative h-full min-h-[240px] w-full overflow-hidden rounded-lg border border-white/[0.07] bg-[#0B0B0E] p-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 engineering-grid opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 left-4 h-36 w-56 rounded-full bg-[#6366F1]/[0.12] blur-[60px]"
        />

        <div className="relative flex h-full flex-col justify-between gap-5">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
            <span className="text-xs font-medium text-[#E4E4E7]">
              Request Guard & Auth Lifecycle
            </span>
            <span className="font-mono text-[11px] text-[#818CF8]">Express · Redis · JWT</span>
          </div>

          <div className="space-y-2">
            {[
              {
                label: 'Sliding-Window Rate Limiter',
                detail: 'Redis (Upstash) · 10 requests per 20s per IP',
                tag: 'Limit',
              },
              {
                label: 'Token Verification & Revocation',
                detail: '15m JWT access · 7d httpOnly refresh cookie',
                tag: 'Auth',
              },
              {
                label: 'Schema & Ownership Enforcement',
                detail: 'Zod validation · bcrypt · user-scoped queries',
                tag: 'Guard',
              },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-3 rounded-md border border-white/[0.07] bg-[#131317] px-3.5 py-2.5"
              >
                <div className="min-w-0">
                  <div className="truncate text-xs font-medium text-[#F4F4F5]">{row.label}</div>
                  <div className="mt-0.5 truncate text-[11px] text-[#A1A1AA]">{row.detail}</div>
                </div>
                <span className="font-mono text-[10px] text-[#A5B4FC] shrink-0">{row.tag}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-white/[0.06] pt-3 font-mono text-[11px] text-[#71717A] tabular-nums">
            <span>Markdown · Pinning · AI summary</span>
            <span>49 Vitest tests</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'veilswap') {
    return (
      <div className="relative overflow-hidden rounded-lg border border-white/[0.07] bg-[#0B0B0E] p-4">
        <div className="flex items-center justify-between text-[11px] text-[#71717A] pb-3 border-b border-white/[0.06]">
          <span className="font-medium text-[#D4D4D8]">Commit-Reveal Execution</span>
          <span className="font-mono">Solidity · Foundry</span>
        </div>
        <div className="mt-4 grid grid-cols-4 items-center gap-2 text-center">
          {[
            { step: '01', name: 'Commit' },
            { step: '02', name: 'Reveal' },
            { step: '03', name: 'TWAP' },
            { step: '04', name: 'Settle' },
          ].map((node, idx) => (
            <div key={node.step} className="relative">
              <div className="rounded border border-white/[0.08] bg-[#131317] py-2.5 px-1">
                <div className="font-mono text-[10px] text-[#71717A]">{node.step}</div>
                <div className="mt-0.5 text-[11px] font-medium text-[#E4E4E7]">{node.name}</div>
              </div>
              {idx < 3 && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 -right-[7px] -translate-y-1/2 text-[10px] text-[#52525B]"
                >
                  ›
                </span>
              )}
            </div>
          ))}
        </div>
        <p className="mt-3 text-[11px] text-[#71717A]">
          Uniswap V3 reference pricing · Unit, fuzz & invariant test coverage
        </p>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-lg border border-white/[0.07] bg-[#0B0B0E] p-4">
      <div className="flex items-center justify-between text-[11px] text-[#71717A] pb-3 border-b border-white/[0.06]">
        <span className="font-medium text-[#D4D4D8]">Signed Reputation Flow</span>
        <span className="font-mono">ERC-721 · Soulbound</span>
      </div>
      <div className="mt-4 grid grid-cols-3 items-center gap-2 text-center">
        {[
          { step: 'Input', name: 'GitHub + CF' },
          { step: '0–1000', name: 'ML Score Sign' },
          { step: 'Verify', name: 'On-Chain Mint' },
        ].map((node, idx) => (
          <div key={node.step} className="relative">
            <div className="rounded border border-white/[0.08] bg-[#131317] py-2.5 px-1.5">
              <div className="font-mono text-[10px] text-[#818CF8]">{node.step}</div>
              <div className="mt-0.5 text-[11px] font-medium text-[#E4E4E7]">{node.name}</div>
            </div>
            {idx < 2 && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 -right-[7px] -translate-y-1/2 text-[10px] text-[#52525B]"
              >
                ›
              </span>
            )}
          </div>
        ))}
      </div>
      <p className="mt-3 text-[11px] text-[#71717A]">
        Explainable developer score · Backend signs · Contract verifies
      </p>
    </div>
  );
}
