'use client'

import { useState } from 'react';
import { uploadFileAction } from '@/app/actions';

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

interface Experience {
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
  experiences: Experience[];
}

interface AdminPanelProps {
  data: PortfolioData;
  onUpdate: (updatedData: PortfolioData) => Promise<void>;
  onClose: () => void;
}

type TabType = 'general' | 'resume' | 'skills' | 'projects' | 'experience';

export default function AdminPanel({ data, onUpdate, onClose }: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<TabType>('general');
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Forms local state derived from props
  const [generalInfo, setGeneralInfo] = useState({
    name: data.name,
    title: data.title,
    bio: data.bio,
    github: data.socialLinks.github,
    linkedin: data.socialLinks.linkedin,
    email: data.socialLinks.email,
    twitter: data.socialLinks.twitter || '',
  });

  // Skills local editing states
  const [newSkill, setNewSkill] = useState({ name: '', category: 'frontend', level: 80 });

  // Projects local editing states
  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    image: '',
    tagsString: '',
    githubLink: '',
    demoLink: '',
  });
  const [projectImageUploading, setProjectImageUploading] = useState(false);

  // Experience local editing states
  const [newExperience, setNewExperience] = useState({
    role: '',
    company: '',
    duration: '',
    description: '',
  });

  const handleSaveGeneral = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg(null);
    try {
      const updated = {
        ...data,
        name: generalInfo.name,
        title: generalInfo.title,
        bio: generalInfo.bio,
        socialLinks: {
          github: generalInfo.github,
          linkedin: generalInfo.linkedin,
          email: generalInfo.email,
          twitter: generalInfo.twitter,
        },
      };
      await onUpdate(updated);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to update general info');
    } finally {
      setSaving(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, field: 'profileImage' | 'resume') => {
    const file = e.target.files?.[0];
    if (!file) return;

    setSaving(true);
    setErrorMsg(null);
    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await uploadFileAction(formData, field);
      if (!res.success) {
        throw new Error(res.error || 'Upload failed');
      }

      // Update state image paths immediately
      if (res.url) {
        const updated = { ...data };
        if (field === 'profileImage') {
          updated.profileImage = res.url;
        } else {
          updated.resumeUrl = res.url;
        }
        await onUpdate(updated);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Upload failed');
    } finally {
      setSaving(false);
    }
  };

  const handleAddSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkill.name) return;
    setSaving(true);
    try {
      const skillItem: Skill = {
        id: `s_${Date.now()}`,
        name: newSkill.name,
        category: newSkill.category,
        level: newSkill.level,
      };
      const updated = {
        ...data,
        skills: [...data.skills, skillItem],
      };
      await onUpdate(updated);
      setNewSkill({ name: '', category: 'frontend', level: 80 });
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to add skill');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteSkill = async (id: string) => {
    setSaving(true);
    try {
      const updated = {
        ...data,
        skills: data.skills.filter((s) => s.id !== id),
      };
      await onUpdate(updated);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to delete skill');
    } finally {
      setSaving(false);
    }
  };

  const handleProjectImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setProjectImageUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await uploadFileAction(formData, 'projectImage');
      if (res.success && res.url) {
        setNewProject((prev) => ({ ...prev, image: res.url }));
      } else {
        throw new Error(res.error || 'Upload failed');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to upload project screenshot');
    } finally {
      setProjectImageUploading(false);
    }
  };

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProject.title || !newProject.description) return;
    setSaving(true);
    try {
      const tagsArray = newProject.tagsString
        ? newProject.tagsString.split(',').map((t) => t.trim()).filter((t) => t.length > 0)
        : [];

      const projectItem: Project = {
        id: `p_${Date.now()}`,
        title: newProject.title,
        description: newProject.description,
        image: newProject.image || '/uploads/project1.png',
        tags: tagsArray,
        githubLink: newProject.githubLink || undefined,
        demoLink: newProject.demoLink || undefined,
      };

      const updated = {
        ...data,
        projects: [...data.projects, projectItem],
      };
      await onUpdate(updated);
      setNewProject({
        title: '',
        description: '',
        image: '',
        tagsString: '',
        githubLink: '',
        demoLink: '',
      });
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to add project');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProject = async (id: string) => {
    setSaving(true);
    try {
      const updated = {
        ...data,
        projects: data.projects.filter((p) => p.id !== id),
      };
      await onUpdate(updated);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to delete project');
    } finally {
      setSaving(false);
    }
  };

  const handleAddExperience = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExperience.role || !newExperience.company || !newExperience.duration) return;
    setSaving(true);
    try {
      const expItem: Experience = {
        id: `e_${Date.now()}`,
        role: newExperience.role,
        company: newExperience.company,
        duration: newExperience.duration,
        description: newExperience.description,
      };
      const updated = {
        ...data,
        experiences: [...data.experiences, expItem],
      };
      await onUpdate(updated);
      setNewExperience({ role: '', company: '', duration: '', description: '' });
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to add experience');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteExperience = async (id: string) => {
    setSaving(true);
    try {
      const updated = {
        ...data,
        experiences: data.experiences.filter((e) => e.id !== id),
      };
      await onUpdate(updated);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to delete experience');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-end">
      {/* Panel Container */}
      <div className="w-full max-w-2xl h-full bg-background border-l border-card-border shadow-2xl flex flex-col animate-fade-in-up">
        {/* Header */}
        <div className="p-6 border-b border-card-border flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-foreground">Customize Portfolio</h2>
            <p className="text-xs text-foreground/50">Change content dynamically, updating local source files.</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg border border-card-border hover:bg-foreground/5 transition-colors cursor-pointer text-foreground"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="px-6 py-2 border-b border-card-border flex items-center gap-2 overflow-x-auto bg-foreground/2">
          {(['general', 'resume', 'skills', 'projects', 'experience'] as TabType[]).map((tab) => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab);
                setErrorMsg(null);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider shrink-0 cursor-pointer ${
                activeTab === tab
                  ? 'bg-brand-primary/10 text-brand-primary'
                  : 'text-foreground/60 hover:text-foreground hover:bg-foreground/5'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {errorMsg && (
            <div className="p-3 rounded bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-semibold">
              {errorMsg}
            </div>
          )}

          {/* TAB: GENERAL */}
          {activeTab === 'general' && (
            <form onSubmit={handleSaveGeneral} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-foreground/60 uppercase">Profile Picture</label>
                <div className="flex items-center gap-4">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden border border-card-border bg-foreground/5">
                    <img src={data.profileImage} alt="Avatar" className="object-cover w-full h-full" />
                  </div>
                  <div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, 'profileImage')}
                      className="text-xs text-foreground/60 file:mr-4 file:py-1.5 file:px-3 file:rounded-lg file:border file:border-card-border file:text-xs file:font-semibold file:bg-card-bg file:text-foreground file:hover:bg-foreground/5 file:cursor-pointer"
                    />
                    <p className="text-[10px] text-foreground/40 mt-1">Upload JPG/PNG. Replaces `/uploads/profile.png`</p>
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-foreground/60 uppercase">Full Name</label>
                  <input
                    type="text"
                    required
                    value={generalInfo.name}
                    onChange={(e) => setGeneralInfo({ ...generalInfo, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-card-border bg-foreground/5 text-foreground focus:outline-none focus:border-brand-primary/50 text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-foreground/60 uppercase">Job Title</label>
                  <input
                    type="text"
                    required
                    value={generalInfo.title}
                    onChange={(e) => setGeneralInfo({ ...generalInfo, title: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-card-border bg-foreground/5 text-foreground focus:outline-none focus:border-brand-primary/50 text-sm"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-foreground/60 uppercase">Short Biography</label>
                <textarea
                  rows={4}
                  required
                  value={generalInfo.bio}
                  onChange={(e) => setGeneralInfo({ ...generalInfo, bio: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-card-border bg-foreground/5 text-foreground focus:outline-none focus:border-brand-primary/50 text-sm resize-none"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-foreground/60 uppercase">GitHub Profile URL</label>
                  <input
                    type="url"
                    value={generalInfo.github}
                    onChange={(e) => setGeneralInfo({ ...generalInfo, github: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-card-border bg-foreground/5 text-foreground focus:outline-none focus:border-brand-primary/50 text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-foreground/60 uppercase">LinkedIn Profile URL</label>
                  <input
                    type="url"
                    value={generalInfo.linkedin}
                    onChange={(e) => setGeneralInfo({ ...generalInfo, linkedin: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-card-border bg-foreground/5 text-foreground focus:outline-none focus:border-brand-primary/50 text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-foreground/60 uppercase">Contact Email</label>
                  <input
                    type="email"
                    value={generalInfo.email}
                    onChange={(e) => setGeneralInfo({ ...generalInfo, email: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-card-border bg-foreground/5 text-foreground focus:outline-none focus:border-brand-primary/50 text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-foreground/60 uppercase">Twitter URL (Optional)</label>
                  <input
                    type="url"
                    value={generalInfo.twitter}
                    onChange={(e) => setGeneralInfo({ ...generalInfo, twitter: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-card-border bg-foreground/5 text-foreground focus:outline-none focus:border-brand-primary/50 text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="w-full py-2.5 rounded-lg bg-brand-primary hover:bg-brand-primary/90 text-white font-semibold text-sm transition-all cursor-pointer disabled:opacity-50"
              >
                {saving ? 'Saving...' : 'Save General Info'}
              </button>
            </form>
          )}

          {/* TAB: RESUME */}
          {activeTab === 'resume' && (
            <div className="space-y-6">
              <div className="glass p-6 rounded-2xl space-y-4">
                <h3 className="font-bold text-sm text-foreground">Upload New Resume</h3>
                <p className="text-xs text-foreground/60">
                  Select a PDF resume file. This will replace the download link file located at `/uploads/resume.pdf` instantly.
                </p>

                <div className="pt-2">
                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={(e) => handleFileUpload(e, 'resume')}
                    className="text-xs text-foreground/60 file:mr-4 file:py-1.5 file:px-3 file:rounded-lg file:border file:border-card-border file:text-xs file:font-semibold file:bg-card-bg file:text-foreground file:hover:bg-foreground/5 file:cursor-pointer"
                  />
                </div>

                <div className="text-xs text-foreground/40 pt-2 border-t border-card-border">
                  Current Document Path: <span className="font-mono text-brand-primary">{data.resumeUrl}</span>
                </div>
              </div>
            </div>
          )}

          {/* TAB: SKILLS */}
          {activeTab === 'skills' && (
            <div className="space-y-6">
              {/* Add Skill Form */}
              <form onSubmit={handleAddSkill} className="glass p-4 rounded-xl space-y-4">
                <h3 className="font-bold text-sm text-foreground">Add Technical Skill</h3>
                
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-foreground/65">Skill Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Next.js, Docker"
                      value={newSkill.name}
                      onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-card-border bg-foreground/5 text-foreground focus:outline-none focus:border-brand-primary/50 text-sm"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-foreground/65">Category</label>
                    <select
                      value={newSkill.category}
                      onChange={(e) => setNewSkill({ ...newSkill, category: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-card-border bg-foreground/5 text-foreground focus:outline-none focus:border-brand-primary/50 text-sm cursor-pointer"
                    >
                      <option value="frontend">Frontend Development</option>
                      <option value="backend">Backend & Database</option>
                      <option value="tools">DevOps & Tools</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-foreground/65">
                    <span>Expertise Level</span>
                    <span className="text-brand-primary font-bold">{newSkill.level}%</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    step="5"
                    value={newSkill.level}
                    onChange={(e) => setNewSkill({ ...newSkill, level: parseInt(e.target.value) })}
                    className="w-full h-1.5 bg-foreground/10 rounded-lg appearance-none cursor-pointer accent-brand-primary"
                  />
                </div>

                <button
                  type="submit"
                  disabled={saving}
                  className="w-full py-2 rounded-lg bg-brand-primary text-white font-semibold text-xs hover:opacity-90 transition-all cursor-pointer"
                >
                  Add Skill
                </button>
              </form>

              {/* Skills List */}
              <div className="space-y-3">
                <h3 className="font-bold text-sm text-foreground">Current Skill List ({data.skills.length})</h3>
                <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                  {data.skills.map((skill) => (
                    <div
                      key={skill.id}
                      className="flex items-center justify-between p-3 rounded-lg border border-card-border bg-card-bg text-sm"
                    >
                      <div>
                        <span className="font-semibold text-foreground">{skill.name}</span>
                        <span className="text-[10px] uppercase font-bold text-brand-primary px-1.5 py-0.5 rounded bg-brand-primary/10 ml-2">
                          {skill.category}
                        </span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-xs font-medium text-foreground/60">{skill.level}%</span>
                        <button
                          type="button"
                          onClick={() => handleDeleteSkill(skill.id)}
                          className="text-red-500 hover:text-red-600 transition-colors p-1 cursor-pointer"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB: PROJECTS */}
          {activeTab === 'projects' && (
            <div className="space-y-6">
              {/* Add Project Form */}
              <form onSubmit={handleAddProject} className="glass p-4 rounded-xl space-y-4">
                <h3 className="font-bold text-sm text-foreground">Add Showcase Project</h3>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-foreground/65">Project Image Cover</label>
                  <div className="flex items-center gap-4">
                    {newProject.image && (
                      <img src={newProject.image} alt="Preview" className="w-14 h-10 object-cover rounded border border-card-border" />
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      disabled={projectImageUploading}
                      onChange={handleProjectImageUpload}
                      className="text-xs text-foreground/60 file:mr-4 file:py-1 file:px-2.5 file:rounded file:border file:border-card-border file:text-[10px] file:font-semibold file:bg-card-bg file:text-foreground file:hover:bg-foreground/5 file:cursor-pointer"
                    />
                  </div>
                  {projectImageUploading && <p className="text-[10px] text-brand-primary animate-pulse">Uploading cover picture...</p>}
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-foreground/65">Project Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Headless E-Commerce"
                    value={newProject.title}
                    onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-card-border bg-foreground/5 text-foreground focus:outline-none focus:border-brand-primary/50 text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-foreground/65">Description</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Brief details about build features and stack..."
                    value={newProject.description}
                    onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-card-border bg-foreground/5 text-foreground focus:outline-none focus:border-brand-primary/50 text-sm resize-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-foreground/65">Technologies/Tags (comma separated)</label>
                  <input
                    type="text"
                    placeholder="e.g. Next.js, Stripe, Prisma"
                    value={newProject.tagsString}
                    onChange={(e) => setNewProject({ ...newProject, tagsString: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-card-border bg-foreground/5 text-foreground focus:outline-none focus:border-brand-primary/50 text-sm"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-foreground/65">Source Code URL</label>
                    <input
                      type="url"
                      placeholder="e.g. https://github.com"
                      value={newProject.githubLink}
                      onChange={(e) => setNewProject({ ...newProject, githubLink: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-card-border bg-foreground/5 text-foreground focus:outline-none focus:border-brand-primary/50 text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-foreground/65">Live Demo URL</label>
                    <input
                      type="url"
                      placeholder="e.g. https://example.com"
                      value={newProject.demoLink}
                      onChange={(e) => setNewProject({ ...newProject, demoLink: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-card-border bg-foreground/5 text-foreground focus:outline-none focus:border-brand-primary/50 text-sm"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={saving || projectImageUploading}
                  className="w-full py-2 rounded-lg bg-brand-primary text-white font-semibold text-xs hover:opacity-90 transition-all cursor-pointer"
                >
                  Add Project
                </button>
              </form>

              {/* Projects List */}
              <div className="space-y-3">
                <h3 className="font-bold text-sm text-foreground">Current Projects ({data.projects.length})</h3>
                <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                  {data.projects.map((proj) => (
                    <div
                      key={proj.id}
                      className="flex items-center justify-between p-3 rounded-lg border border-card-border bg-card-bg text-sm"
                    >
                      <div className="flex items-center gap-3">
                        <img src={proj.image} alt="" className="w-10 h-8 object-cover rounded border border-card-border" />
                        <div>
                          <p className="font-semibold text-foreground">{proj.title}</p>
                          <p className="text-[10px] text-foreground/50 max-w-xs truncate">{proj.description}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteProject(proj.id)}
                        className="text-red-500 hover:text-red-600 transition-colors p-1 cursor-pointer"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB: EXPERIENCE */}
          {activeTab === 'experience' && (
            <div className="space-y-6">
              {/* Add Experience Form */}
              <form onSubmit={handleAddExperience} className="glass p-4 rounded-xl space-y-4">
                <h3 className="font-bold text-sm text-foreground">Add Work Experience</h3>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-foreground/65">Role Title</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Senior Software Engineer"
                      value={newExperience.role}
                      onChange={(e) => setNewExperience({ ...newExperience, role: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-card-border bg-foreground/5 text-foreground focus:outline-none focus:border-brand-primary/50 text-sm"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-foreground/65">Company Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Google Inc."
                      value={newExperience.company}
                      onChange={(e) => setNewExperience({ ...newExperience, company: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-card-border bg-foreground/5 text-foreground focus:outline-none focus:border-brand-primary/50 text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-foreground/65">Duration / Years</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 2024 - Present, or June 2022 - Dec 2023"
                    value={newExperience.duration}
                    onChange={(e) => setNewExperience({ ...newExperience, duration: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-card-border bg-foreground/5 text-foreground focus:outline-none focus:border-brand-primary/50 text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-foreground/65">Description / Achievements</label>
                  <textarea
                    rows={4}
                    placeholder="Describe your responsibilities, team size, achievements..."
                    value={newExperience.description}
                    onChange={(e) => setNewExperience({ ...newExperience, description: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-card-border bg-foreground/5 text-foreground focus:outline-none focus:border-brand-primary/50 text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={saving}
                  className="w-full py-2 rounded-lg bg-brand-primary text-white font-semibold text-xs hover:opacity-90 transition-all cursor-pointer"
                >
                  Add Experience
                </button>
              </form>

              {/* Experiences List */}
              <div className="space-y-3">
                <h3 className="font-bold text-sm text-foreground">Current Timeline Experiences ({data.experiences.length})</h3>
                <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                  {data.experiences.map((exp) => (
                    <div
                      key={exp.id}
                      className="flex items-center justify-between p-3 rounded-lg border border-card-border bg-card-bg text-sm"
                    >
                      <div>
                        <p className="font-semibold text-foreground">{exp.role}</p>
                        <p className="text-xs text-foreground/60">{exp.company} ({exp.duration})</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteExperience(exp.id)}
                        className="text-red-500 hover:text-red-600 transition-colors p-1 cursor-pointer"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
