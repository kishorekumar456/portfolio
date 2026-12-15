import { ArrowUpRight, Mail } from 'lucide-react';
import { KEY_METRICS, PROFILE, PROFILE_LINKS } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const quickLinks = PROFILE_LINKS.slice(0, 3);

  return (
    <section id="top" className="pt-10 pb-14 sm:pt-14 sm:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-medium tracking-wide text-slate-500 sm:text-sm">
                {PROFILE.location} <span aria-hidden="true">·</span> {PROFILE.role}
              </p>

              <h1
                className="mt-4 font-display font-bold tracking-tight text-[#0B0F17] text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4.1vw, 3.65rem)', lineHeight: 1.07 }}
              >
                {PROFILE.headline}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                {PROFILE.lead}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  Get in Touch
                </a>
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B0F17] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  Explore Projects
                </a>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex min-h-[44px] items-center justify-center px-3 py-2 text-sm font-medium text-slate-600 whitespace-nowrap shrink-0 underline decoration-slate-300 underline-offset-6 transition-colors hover:text-[#0B0F17] hover:decoration-[#2563EB] cursor-pointer"
                >
                  Resume PDF
                </button>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-200 pt-5 text-sm text-slate-600">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 font-medium text-[#0B0F17] transition-colors hover:text-[#2563EB]"
              >
                <Mail className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>
              {quickLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1 font-medium text-slate-600 transition-colors hover:text-[#2563EB]"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="flex lg:col-span-5">
            <div className="flex w-full flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <span className="text-xs font-semibold tracking-wide text-slate-500">
                  Engineering Profile
                </span>
                <span className="font-mono text-xs text-slate-500 tabular-nums">
                  2025 — 2029
                </span>
              </div>

              <div className="overflow-hidden rounded-xl border border-slate-100 bg-slate-50 p-4">
                <svg
                  viewBox="0 0 360 156"
                  className="h-36 w-full"
                  role="img"
                  aria-label="Abstract architectural waveform representing full-stack and AI systems"
                >
                  <defs>
                    <linearGradient id="heroWave" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#2563EB" stopOpacity="0.18" />
                      <stop offset="100%" stopColor="#2563EB" stopOpacity="0.02" />
                    </linearGradient>
                  </defs>
                  <g stroke="#E2E8F0" strokeWidth="1">
                    <line x1="0" y1="32" x2="360" y2="32" />
                    <line x1="0" y1="72" x2="360" y2="72" />
                    <line x1="0" y1="112" x2="360" y2="112" />
                    <line x1="90" y1="0" x2="90" y2="140" />
                    <line x1="180" y1="0" x2="180" y2="140" />
                    <line x1="270" y1="0" x2="270" y2="140" />
                  </g>
                  <path
                    d="M 12 108 C 64 108, 84 48, 132 62 C 176 74, 204 28, 252 38 C 296 48, 318 24, 348 28 L 348 140 L 12 140 Z"
                    fill="url(#heroWave)"
                  />
                  <path
                    d="M 12 108 C 64 108, 84 48, 132 62 C 176 74, 204 28, 252 38 C 296 48, 318 24, 348 28"
                    fill="none"
                    stroke="#2563EB"
                    strokeWidth="2.25"
                    strokeLinecap="round"
                  />
                  <circle cx="132" cy="62" r="4" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
                  <circle cx="252" cy="38" r="4" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
                  <circle cx="348" cy="28" r="4.5" fill="#2563EB" />
                  <text x="12" y="152" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">
                    Web Systems · Applied ML · Automation
                  </text>
                </svg>
              </div>

              <p className="text-sm leading-relaxed text-slate-600">
                Bridging clean React + Express engineering with predictive analytics and accessible voice AI.
              </p>

              <dl className="mt-auto divide-y divide-slate-100 border-t border-slate-100 text-sm">
                <div className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="text-slate-500">Focus Areas</dt>
                  <dd className="text-right font-medium text-[#0B0F17]">
                    Full-Stack Web · AI/ML · n8n
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="text-slate-500">Institution</dt>
                  <dd className="text-right font-medium text-[#0B0F17]">
                    SNS College of Technology
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="text-slate-500">National Qualifier</dt>
                  <dd className="text-right font-medium text-[#0B0F17]">
                    MSME Idea Hackathon 6.0
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 pt-2.5">
                  <dt className="text-slate-500">Global Ranking</dt>
                  <dd className="text-right font-medium text-[#2563EB] tabular-nums">
                    Python Top 25% (TestDome)
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 lg:grid-cols-4">
          {KEY_METRICS.map((metric) => (
            <div key={metric.label} className="bg-white p-5 sm:p-6">
              <div className="font-display text-2xl font-bold tracking-tight text-[#0B0F17] tabular-nums sm:text-3xl">
                {metric.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-slate-800">{metric.label}</div>
              <div className="mt-0.5 text-xs text-slate-500">{metric.detail}</div>
            </div>
          ))}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="mt-12 overflow-hidden border-y border-slate-200 bg-white py-3 text-xs font-medium tracking-wide text-slate-500"
      >
        <div className="marquee-track flex w-max gap-8 whitespace-nowrap">
          <span>Full-Stack Web Development · React &amp; TypeScript · Express &amp; MongoDB · Applied AI &amp; NLP · Predictive Analytics · Workflow Automation · Responsive Design</span>
          <span>Full-Stack Web Development · React &amp; TypeScript · Express &amp; MongoDB · Applied AI &amp; NLP · Predictive Analytics · Workflow Automation · Responsive Design</span>
        </div>
      </div>
    </section>
  );
}
