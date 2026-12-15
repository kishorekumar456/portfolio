import type {
  ProjectCategory,
  ProjectItem,
  SkillCategory,
  SkillItem,
} from '../data/portfolioData';

export function filterSkillsByCategory(
  skills: SkillItem[],
  category: SkillCategory,
): SkillItem[] {
  if (category === 'All') {
    return skills;
  }
  return skills.filter((skill) => skill.category === category);
}

export function filterProjectsByCategory(
  projects: ProjectItem[],
  category: ProjectCategory,
): ProjectItem[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}
