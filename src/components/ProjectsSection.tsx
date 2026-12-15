import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { filterProjectsByCategory } from '../utils/portfolioFilters';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'AI & ML',
  'Full-Stack Web',
  'Accessibility',
];

function ProjectVisual({ type }: { type: ProjectItem['visualType'] }) {
  if (type === 'aquaguard') {
    return (
      <svg
        viewBox="0 0 480 180"
        className="h-44 w-full"
        role="img"
        aria-label="AquaGuard AI freshwater conservation predictive curve"
      >
        <g stroke="#E2E8F0" strokeWidth="1">
          <line x1="24" y1="36" x2="456" y2="36" />
          <line x1="24" y1="78" x2="456" y2="78" />
          <line x1="24" y1="120" x2="456" y2="120" />
          <line x1="132" y1="20" x2="132" y2="156" />
          <line x1="240" y1="20" x2="240" y2="156" />
          <line x1="348" y1="20" x2="348" y2="156" />
        </g>
        <path
          d="M 28 118 C 96 112, 136 52, 196 64 C 260 76, 304 128, 372 96 C 408 80, 434 52, 452 46"
          fill="none"
          stroke="#94A3B8"
          strokeDasharray="4 4"
          strokeWidth="1.75"
        />
        <path
          d="M 28 118 C 96 108, 148 84, 210 92 C 272 100, 326 134, 452 126"
          fill="none"
          stroke="#2563EB"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="210" cy="92" r="4.5" fill="#2563EB" />
        <circle cx="348" cy="119" r="4.5" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.5" />
        <text x="28" y="148" fill="#64748B" fontSize="11" fontFamily="JetBrains Mono, monospace">
          Baseline Cooling Load vs. ML Conservation Forecast
        </text>
      </svg>
    );
  }

  if (type === 'voice-dining') {
    return (
      <svg
        viewBox="0 0 360 150"
        className="h-36 w-full"
        role="img"
        aria-label="Voice waveform and natural language intent diagram"
      >
        {[24, 52, 34, 68, 92, 58, 84, 42, 74, 96, 62, 40, 68, 46, 26].map((h, idx) => (
          <rect
            key={idx}
            x={32 + idx * 20}
            y={75 - h / 2}
            width="8"
            height={h}
            rx="4"
            fill={idx >= 4 && idx <= 10 ? '#2563EB' : '#CBD5E1'}
          />
        ))}
      </svg>
    );
  }

  if (type === 'mern-portfolio') {
    return (
      <svg
        viewBox="0 0 360 150"
        className="h-36 w-full"
        role="img"
        aria-label="React frontend to Express API and MongoDB persistence diagram"
      >
        <rect x="24" y="45" width="84" height="58" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="66" y="78" textAnchor="middle" fill="#0B0F17" fontSize="11" fontWeight="600">
          React SPA
        </text>
        <line x1="108" y1="74" x2="138" y2="74" stroke="#2563EB" strokeWidth="2" />
        <rect x="138" y="45" width="84" height="58" rx="10" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.5" />
        <text x="180" y="78" textAnchor="middle" fill="#1D4ED8" fontSize="11" fontWeight="600">
          Express API
        </text>
        <line x1="222" y1="74" x2="252" y2="74" stroke="#2563EB" strokeWidth="2" />
        <rect x="252" y="45" width="84" height="58" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="294" y="78" textAnchor="middle" fill="#0B0F17" fontSize="11" fontWeight="600">
          MongoDB
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 150"
      className="h-36 w-full"
      role="img"
      aria-label="Responsive portfolio layout wireframe"
    >
      <rect x="34" y="24" width="292" height="102" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
      <line x1="34" y1="48" x2="326" y2="48" stroke="#E2E8F0" strokeWidth="1.5" />
      <rect x="52" y="64" width="120" height="12" rx="4" fill="#0B0F17" />
      <rect x="52" y="84" width="168" height="8" rx="4" fill="#CBD5E1" />
      <rect x="52" y="98" width="76" height="14" rx="4" fill="#2563EB" />
      <rect x="236" y="64" width="70" height="48" rx="6" fill="#F1F5F9" stroke="#E2E8F0" />
    </svg>
  );
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [category, setCategory] = useState<ProjectCategory>('All');
  const filteredProjects = filterProjectsByCategory(PROJECTS, category);

  return (
    <section id="projects" className="border-t border-slate-200 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#2563EB]">Projects</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B0F17] text-balance sm:text-4xl">
              Selected engineering and AI work.
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-1.5 rounded-xl bg-slate-100 p-1"
          >
            {PROJECT_CATEGORIES.map((item) => {
              const active = category === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    active
                      ? 'bg-white text-[#0B0F17] shadow-xs'
                      : 'text-slate-600 hover:text-[#0B0F17]'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        <div
          data-testid="projects-grid"
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {filteredProjects.map((project) => {
            const isWide = project.featured && filteredProjects.length > 1;
            return (
              <article
                key={project.id}
                className={`flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 ${
                  isWide ? 'md:col-span-2 lg:grid lg:grid-cols-12 lg:gap-8 lg:items-center' : ''
                }`}
              >
                <div className={isWide ? 'lg:col-span-7' : ''}>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{project.year}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#2563EB]">{project.recognition}</span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[#0B0F17] sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-500">{project.subtitle}</p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {project.summary}
                  </p>

                  <p className="mt-4 font-mono text-xs text-slate-500">
                    {project.stack.join(' · ')}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#0B0F17] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] cursor-pointer"
                    >
                      View Case Study
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline hover:underline-offset-4"
                      >
                        <span>Visit Live Site</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}

                    {project.repoUrl && !project.liveUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-[#2563EB]"
                      >
                        <span>GitHub Profile</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                <div
                  className={`mt-6 overflow-hidden rounded-xl border border-slate-100 bg-slate-50 p-4 ${
                    isWide ? 'lg:col-span-5 lg:mt-0' : ''
                  }`}
                >
                  <ProjectVisual type={project.visualType} />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
