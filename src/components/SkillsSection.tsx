import { useState } from 'react';
import {
  LANGUAGES,
  PROFESSIONAL_SKILLS,
  SKILLS,
  type SkillCategory,
} from '../data/portfolioData';
import { filterSkillsByCategory } from '../utils/portfolioFilters';

const SKILL_CATEGORIES: SkillCategory[] = [
  'All',
  'Frontend & Design',
  'Backend & Databases',
  'AI & Automation',
  'CS & Tooling',
];

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All');
  const visibleSkills = filterSkillsByCategory(SKILLS, selectedCategory);

  return (
    <section id="skills" className="border-t border-slate-200 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#2563EB]">Skills</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B0F17] text-balance sm:text-4xl">
              Technical stack across web, data, and AI.
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter skills by domain"
            className="flex flex-wrap gap-1 rounded-xl border border-slate-200/80 bg-slate-100 p-1"
          >
            {SKILL_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer sm:px-3 ${
                    active
                      ? 'bg-white text-[#0B0F17] shadow-xs'
                      : 'text-slate-600 hover:text-[#0B0F17]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div
          data-testid="skills-grid"
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleSkills.map((skill) => (
            <div
              key={skill.name}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 transition-colors duration-150 hover:border-slate-300"
            >
              <div>
                <div className="text-xs font-medium text-slate-500">{skill.category}</div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-[#0B0F17]">
                  {skill.name}
                </h3>
              </div>
              <p className="mt-2 text-sm text-slate-600">{skill.context}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 border-t border-slate-200 pt-8 md:grid-cols-2">
          <div>
            <h3 className="text-xs font-semibold tracking-wide text-slate-500">
              Professional Strengths
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#0B0F17]">
              {PROFESSIONAL_SKILLS.join(' · ')}
            </p>
          </div>
          <div>
            <h3 className="text-xs font-semibold tracking-wide text-slate-500">Languages</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#0B0F17]">
              {LANGUAGES.map((lang) => `${lang.name} (${lang.level})`).join(' · ')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
