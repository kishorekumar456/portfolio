import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { SkillsSection } from './components/SkillsSection';
import { PROFILE, type ProjectItem } from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0B0F17]">
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <main>
        <HeroSection onOpenResume={() => setResumeOpen(true)} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <ContactSection />
      </main>

      <footer className="border-t border-slate-200 bg-[#F8FAFC] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-sm text-slate-600 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>© 2026 {PROFILE.name}. Coimbatore, Tamil Nadu.</p>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#about" className="hover:text-[#0B0F17]">
              About
            </a>
            <a href="#skills" className="hover:text-[#0B0F17]">
              Skills
            </a>
            <a href="#projects" className="hover:text-[#0B0F17]">
              Projects
            </a>
            <a href="#contact" className="hover:text-[#0B0F17]">
              Contact
            </a>
            <a href={`mailto:${PROFILE.email}`} className="font-medium text-[#2563EB] hover:underline">
              {PROFILE.email}
            </a>
          </div>
        </div>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
