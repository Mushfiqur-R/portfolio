'use client'

import { useState } from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import Skills from './Skills';
import Projects from './Projects';
import Experience from './Experience';
import Contact from './Contact';
import AdminPanel from './AdminPanel';
import { updatePortfolioData } from '@/app/actions';

interface Skill {
  id: string;
  name: string;
  category: string;
  level: number;
}

interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  githubLink?: string;
  demoLink?: string;
}

interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  duration: string;
  description: string;
}

interface PortfolioData {
  name: string;
  title: string;
  bio: string;
  profileImage: string;
  resumeUrl: string;
  socialLinks: {
    github: string;
    linkedin: string;
    email: string;
    twitter?: string;
  };
  skills: Skill[];
  projects: Project[];
  experiences: ExperienceItem[];
}

interface PortfolioClientProps {
  initialData: PortfolioData;
  showCustomize: boolean;
}

export default function PortfolioClient({ initialData, showCustomize }: PortfolioClientProps) {
  const [data, setData] = useState<PortfolioData>(initialData);
  const [adminOpen, setAdminOpen] = useState(false);

  const handleUpdate = async (updatedData: PortfolioData) => {
    // Optimistically update client state
    setData(updatedData);
    
    // Persist to JSON file via Server Action
    const res = await updatePortfolioData(updatedData);
    if (!res.success) {
      // Revert if write fails
      setData(data);
      throw new Error('Could not persist changes to the server.');
    }
  };

  return (
    <div className="flex-1 flex flex-col">
      {/* Sticky Header Navigation */}
      <Navbar onOpenAdmin={() => setAdminOpen(true)} showCustomize={showCustomize} />

      {/* Main Core Sections */}
      <main className="flex-1">
        {/* About / Intro Section */}
        <Hero
          name={data.name}
          title={data.title}
          bio={data.bio}
          profileImage={data.profileImage}
          resumeUrl={data.resumeUrl}
          socialLinks={data.socialLinks}
        />

        {/* Separator line */}
        <div className="max-w-6xl mx-auto px-6">
          <div className="h-px bg-card-border" />
        </div>

        {/* Skills Section */}
        <Skills skills={data.skills} />

        {/* Separator line */}
        <div className="max-w-6xl mx-auto px-6">
          <div className="h-px bg-card-border" />
        </div>

        {/* Projects Section */}
        <Projects projects={data.projects} />

        {/* Separator line */}
        <div className="max-w-6xl mx-auto px-6">
          <div className="h-px bg-card-border" />
        </div>

        {/* Experience Section */}
        <Experience experiences={data.experiences} />

        {/* Separator line */}
        <div className="max-w-6xl mx-auto px-6">
          <div className="h-px bg-card-border" />
        </div>

        {/* Contact Section */}
        <Contact email={data.socialLinks.email} />
      </main>

      {/* Footer copyright */}
      <footer className="py-8 px-6 border-t border-card-border bg-foreground/2 text-center text-xs text-foreground/40">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} {data.name}. All rights reserved.</p>
          <div className="flex items-center gap-4 text-[10px] uppercase font-bold tracking-wider">
            <a href="#about" className="hover:text-brand-primary">About</a>
            <a href="#skills" className="hover:text-brand-primary">Skills</a>
            <a href="#projects" className="hover:text-brand-primary">Projects</a>
            <a href="#contact" className="hover:text-brand-primary">Contact</a>
          </div>
        </div>
      </footer>

      {/* Customize Dialog Modal Overlay */}
      {showCustomize && adminOpen && (
        <AdminPanel
          data={data}
          onUpdate={handleUpdate}
          onClose={() => setAdminOpen(false)}
        />
      )}
    </div>
  );
}
