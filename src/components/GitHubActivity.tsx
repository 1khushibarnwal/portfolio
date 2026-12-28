import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Code2, ExternalLink, Github, Star } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolio';

interface GitHubProfile {
  login: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
}

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
  updated_at: string;
}

function formatDate(iso: string) {
  try {
    return new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' }).format(new Date(iso));
  } catch {
    return '';
  }
}

export default function GitHubActivity() {
  const [profile, setProfile] = useState<GitHubProfile | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [state, setState] = useState<'loading' | 'live' | 'fallback'>('loading');

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 6000);

    async function loadGitHub() {
      try {
        const [profileRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${PROFILE.githubUsername}`, {
            signal: controller.signal,
            headers: { Accept: 'application/vnd.github+json' },
          }),
          fetch(
            `https://api.github.com/users/${PROFILE.githubUsername}/repos?sort=updated&per_page=8&type=owner`,
            {
              signal: controller.signal,
              headers: { Accept: 'application/vnd.github+json' },
            }
          ),
        ]);

        if (!profileRes.ok || !reposRes.ok) {
          throw new Error('GitHub API unavailable');
        }

        const profileData: GitHubProfile = await profileRes.json();
        const reposData: GitHubRepo[] = await reposRes.json();

        const ownRepos = reposData.filter((repo) => !repo.fork).slice(0, 4);
        setProfile(profileData);
        setRepos(ownRepos);
        setState('live');
      } catch {
        setState('fallback');
      } finally {
        window.clearTimeout(timeoutId);
      }
    }

    loadGitHub();

    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  const fallbackRepos = PROJECTS.filter((p) => Boolean(p.githubUrl)).map((p) => ({
    name: p.name,
    description: p.summary,
    url: p.githubUrl as string,
    language: p.stack[0],
  }));

  return (
    <section
      id="github"
      className="scroll-mt-16 border-b border-white/[0.06] bg-[#09090B] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#818CF8]">Developer Activity</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl">
              Explore the code directly.
            </h2>
          </div>

          <a
            href={`https://github.com/${PROFILE.githubUsername}`}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex w-fit items-center gap-2 rounded-lg border border-white/[0.14] bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-[#F4F4F5] hover:border-white/[0.28] hover:bg-white/[0.07] transition-colors whitespace-nowrap shrink-0"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>@{PROFILE.githubUsername}</span>
            <ArrowUpRight className="h-4 w-4 text-[#71717A]" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left column: GitHub repositories (live public API or honest static fallback) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-xl border border-white/[0.08] bg-[#111114] p-6 lg:col-span-8"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-white/[0.07] pb-4">
              <div>
                <h3 className="font-display text-base font-semibold text-[#F4F4F5]">
                  {state === 'live' ? 'Recent Public Repositories' : 'Featured Repositories'}
                </h3>
                <p className="mt-0.5 text-xs text-[#71717A]">
                  {state === 'live'
                    ? 'Fetched live from the public GitHub API'
                    : 'Direct links to public project repositories on GitHub'}
                </p>
              </div>
              {state === 'live' && profile && (
                <p className="font-mono text-xs text-[#A1A1AA] tabular-nums">
                  {profile.public_repos} public repos
                  <span aria-hidden="true" className="mx-2 text-[#52525B]">·</span>
                  {profile.followers} followers
                </p>
              )}
            </div>

            {state === 'loading' && (
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2" aria-busy="true">
                {[0, 1, 2, 3].map((idx) => (
                  <div
                    key={idx}
                    className="h-28 animate-pulse rounded-lg border border-white/[0.05] bg-white/[0.02]"
                  />
                ))}
              </div>
            )}

            {state === 'live' && (
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {repos.length > 0 ? (
                  repos.map((repo) => (
                    <a
                      key={repo.id}
                      href={repo.html_url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group flex flex-col justify-between rounded-lg border border-white/[0.07] bg-[#0B0B0E] p-4 transition-colors hover:border-[#6366F1]/45"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span className="truncate font-display text-sm font-semibold text-[#F4F4F5] group-hover:text-[#A5B4FC] transition-colors">
                            {repo.name}
                          </span>
                          <ExternalLink
                            className="h-3.5 w-3.5 shrink-0 text-[#52525B] group-hover:text-[#A1A1AA]"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#A1A1AA]">
                          {repo.description || 'Public repository on GitHub.'}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-2 text-[11px] text-[#71717A] tabular-nums">
                        <span>{repo.language || 'Code'}</span>
                        <span className="inline-flex items-center gap-2.5">
                          {repo.stargazers_count > 0 && (
                            <span className="inline-flex items-center gap-1">
                              <Star className="h-3 w-3" aria-hidden="true" />
                              {repo.stargazers_count}
                            </span>
                          )}
                          <span>Updated {formatDate(repo.updated_at)}</span>
                        </span>
                      </div>
                    </a>
                  ))
                ) : (
                  <p className="col-span-2 py-8 text-center text-sm text-[#A1A1AA]">
                    Visit GitHub to browse all public repositories.
                  </p>
                )}
              </div>
            )}

            {state === 'fallback' && (
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {fallbackRepos.map((repo) => (
                  <a
                    key={repo.name}
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex flex-col justify-between rounded-lg border border-white/[0.07] bg-[#0B0B0E] p-4 transition-colors hover:border-[#6366F1]/45"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="truncate font-display text-sm font-semibold text-[#F4F4F5] group-hover:text-[#A5B4FC] transition-colors">
                          {repo.name}
                        </span>
                        <ExternalLink
                          className="h-3.5 w-3.5 shrink-0 text-[#52525B] group-hover:text-[#A1A1AA]"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#A1A1AA]">
                        {repo.description}
                      </p>
                    </div>
                    <p className="mt-4 font-mono text-[11px] text-[#71717A]">{repo.language}</p>
                  </a>
                ))}
              </div>
            )}
          </motion.div>

          {/* Right column: Verified Problem Solving (LeetCode) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#111114] p-6 lg:col-span-4"
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
                <h3 className="font-display text-base font-semibold text-[#F4F4F5]">
                  Algorithmic Practice
                </h3>
                <Code2 className="h-4 w-4 text-[#818CF8]" aria-hidden="true" />
              </div>

              <div className="mt-6">
                <p className="font-display text-4xl font-bold tracking-tight text-[#FAFAFA] tabular-nums">
                  {PROFILE.leetcodeSolved.total}
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#D4D4D8]">
                  LeetCode problems solved in {PROFILE.leetcodeSolved.language}
                </p>
                <p className="mt-1 text-xs text-[#A1A1AA] tabular-nums">
                  Includes {PROFILE.leetcodeSolved.mediumHard} Medium/Hard problems
                </p>
              </div>

              <p className="mt-5 text-sm leading-[1.65] text-[#A1A1AA]">
                Consistent focus on clean Java solutions, edge-case reasoning, and explicit time/space complexity analysis.
              </p>
            </div>

            <a
              href="https://leetcode.com/u/1khushibarnwal/"
              target="_blank"
              rel="noreferrer noopener"
              className="mt-6 inline-flex items-center justify-between rounded-lg border border-white/[0.12] bg-[#0B0B0E] px-4 py-2.5 text-xs font-medium text-[#F4F4F5] hover:border-[#6366F1]/50 hover:text-white transition-colors"
            >
              <span>View LeetCode Profile</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#818CF8]" aria-hidden="true" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
