import { useState } from 'react';
import {
  CERTIFICATIONS,
  CORE_TRAITS,
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  EXTRACURRICULARS,
} from '../data/portfolioData';

type AboutTab = 'experience' | 'education' | 'recognition';

export function AboutSection() {
  const [activeTab, setActiveTab] = useState<AboutTab>('experience');

  return (
    <section id="about" className="border-t border-slate-200 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-[#2563EB]">About</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B0F17] text-balance sm:text-4xl">
              Curious builder turning CS fundamentals into deployed software.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              I am a B.E. Computer Science Engineering student at SNS College of Technology in
              Coimbatore (2025–2029) with a 9.13 CGPA in Semester 2. My work bridges modern React
              interfaces, Express and MongoDB APIs, and applied machine learning.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Across four industry and NGO internships, national hackathons, and symposium paper
              presentations, I focus on reliable engineering, accessible user experiences, and
              clear documentation.
            </p>

            <div className="mt-8 divide-y divide-slate-200 border-t border-slate-200">
              {CORE_TRAITS.map((trait) => (
                <div key={trait.number} className="py-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-medium text-[#2563EB] tabular-nums">
                      {trait.number}.
                    </span>
                    <h3 className="font-display text-base font-semibold text-[#0B0F17]">
                      {trait.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 pl-7 text-sm leading-relaxed text-slate-600">
                    {trait.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
                <h3 className="font-display text-lg font-semibold text-[#0B0F17]">
                  Background &amp; Credentials
                </h3>
                <div
                  role="tablist"
                  aria-label="Background categories"
                  className="inline-flex rounded-lg bg-slate-100 p-1"
                >
                  {(
                    [
                      { id: 'experience', label: 'Experience' },
                      { id: 'education', label: 'Education' },
                      { id: 'recognition', label: 'Certifications' },
                    ] as const
                  ).map((tab) => {
                    const selected = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveTab(tab.id)}
                        className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                          selected
                            ? 'bg-white text-[#0B0F17] shadow-xs'
                            : 'text-slate-600 hover:text-[#0B0F17]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {activeTab === 'experience' && (
                <div role="tabpanel" className="divide-y divide-slate-100">
                  {EXPERIENCE_ITEMS.map((item) => (
                    <article key={`${item.role}-${item.organization}`} className="py-5 first:pt-6 last:pb-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-display text-base font-semibold text-[#0B0F17]">
                          {item.role}
                        </h4>
                        <span className="font-mono text-xs text-slate-500 tabular-nums">
                          {item.period}
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-medium text-[#2563EB]">{item.organization}</p>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.summary}</p>
                    </article>
                  ))}
                </div>
              )}

              {activeTab === 'education' && (
                <div role="tabpanel" className="divide-y divide-slate-100">
                  {EDUCATION_ITEMS.map((edu) => (
                    <article key={edu.degree} className="py-5 first:pt-6 last:pb-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-display text-base font-semibold text-[#0B0F17]">
                          {edu.degree}
                        </h4>
                        <span className="font-mono text-xs text-slate-500 tabular-nums">
                          {edu.period}
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-medium text-slate-700">{edu.institution}</p>
                      <p className="mt-2 font-mono text-xs text-[#2563EB] tabular-nums">
                        {edu.score}
                      </p>
                    </article>
                  ))}
                </div>
              )}

              {activeTab === 'recognition' && (
                <div role="tabpanel" className="pt-6 space-y-6">
                  <div className="divide-y divide-slate-100">
                    {CERTIFICATIONS.map((cert) => (
                      <div key={cert.title} className="py-3.5 first:pt-0">
                        <h4 className="text-sm font-semibold text-[#0B0F17]">{cert.title}</h4>
                        <p className="mt-1 text-sm text-slate-600">{cert.detail}</p>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-slate-200 pt-5">
                    <h4 className="text-xs font-semibold tracking-wide text-slate-500">
                      Extracurriculars &amp; Discipline
                    </h4>
                    <ul className="mt-3 space-y-2 text-sm text-slate-600">
                      {EXTRACURRICULARS.map((activity) => (
                        <li key={activity} className="flex gap-2.5">
                          <span aria-hidden="true" className="text-slate-400">
                            ·
                          </span>
                          <span>{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
