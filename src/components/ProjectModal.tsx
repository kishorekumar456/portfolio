import { ArrowUpRight, X } from 'lucide-react';
import { useEffect } from 'react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={`Close ${project.title} details`}
          className="absolute top-5 right-5 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 hover:text-[#0B0F17] cursor-pointer"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="pr-12">
          <p className="text-xs font-medium text-slate-500">
            {project.category} <span aria-hidden="true">·</span> {project.year}
          </p>
          <h3
            id="project-modal-title"
            className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B0F17]"
          >
            {project.title}
          </h3>
          <p className="mt-1 text-sm font-medium text-[#2563EB]">{project.recognition}</p>
        </div>

        <p className="mt-5 text-base leading-relaxed text-slate-600">{project.summary}</p>

        <div className="mt-6 border-t border-slate-200 pt-5">
          <h4 className="text-xs font-semibold tracking-wide text-slate-500">
            Implementation &amp; Impact
          </h4>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-2.5">
                <span aria-hidden="true" className="text-[#2563EB]">
                  ·
                </span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 border-t border-slate-200 pt-5">
          <h4 className="text-xs font-semibold tracking-wide text-slate-500">
            Technologies Used
          </h4>
          <p className="mt-2 font-mono text-xs text-slate-700">{project.stack.join(' · ')}</p>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
            >
              <span>Open Live Site</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0B0F17] transition-colors hover:bg-slate-50"
            >
              <span>View GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-200 cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
