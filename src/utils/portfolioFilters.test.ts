import assert from 'node:assert/strict';
import test from 'node:test';
import { PROJECTS, SKILLS } from '../data/portfolioData';
import { filterProjectsByCategory, filterSkillsByCategory } from './portfolioFilters';

test('filterSkillsByCategory returns all skills or matches specific category', () => {
  assert.equal(filterSkillsByCategory(SKILLS, 'All').length, SKILLS.length);

  const aiSkills = filterSkillsByCategory(SKILLS, 'AI & Automation');
  assert.ok(aiSkills.length > 0);
  assert.equal(
    aiSkills.every((s) => s.category === 'AI & Automation'),
    true,
  );
});

test('filterProjectsByCategory filters projects cleanly', () => {
  assert.equal(filterProjectsByCategory(PROJECTS, 'All').length, PROJECTS.length);

  const webProjects = filterProjectsByCategory(PROJECTS, 'Full-Stack Web');
  assert.equal(webProjects.length, 2);
  assert.equal(
    webProjects.every((p) => p.category === 'Full-Stack Web'),
    true,
  );
});
