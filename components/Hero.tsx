'use client'

import { useState, useEffect } from 'react';
import Image from 'next/image';

interface HeroProps {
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
}

export default function Hero({ name, title, bio, profileImage, resumeUrl, socialLinks }: HeroProps) {
  const [displayedName, setDisplayedName] = useState('');
  
  useEffect(() => {
    // Reset if the name prop changes and current displayedName is not a prefix of the new name
    if (!name.startsWith(displayedName)) {
      setDisplayedName('');
      return;
    }

    if (displayedName.length < name.length) {
      const timeout = setTimeout(() => {
        setDisplayedName(name.slice(0, displayedName.length + 1));
      }, 60);
      return () => clearTimeout(timeout);
    } else {
      // Wait 8 seconds, then reset name to trigger the typing loop again
      const resetTimeout = setTimeout(() => {
        setDisplayedName('');
      }, 8000); // 8 seconds delay
      return () => clearTimeout(resetTimeout);
    }
  }, [displayedName, name]);

  return (
    <section id="about" className="relative pt-32 pb-20 px-6 max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 min-h-[90vh]">
      {/* Background radial glow */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-brand-primary/10 blur-[100px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-80 h-80 rounded-full bg-brand-secondary/10 blur-[100px] pointer-events-none -z-10" />

      {/* Hero Left Content */}
      <div className="flex-1 space-y-6 text-center md:text-left animate-fade-in-up">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-card-border bg-card-bg text-xs font-semibold text-brand-primary">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-primary"></span>
          </span>
          Available for New Projects
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground select-none">
          Hi, I am <br />
          <span
            className="relative bg-clip-text text-transparent font-extrabold animate-text-shimmer inline pr-2 mt-2"
            style={{ backgroundImage: 'linear-gradient(90deg, rgb(239,68,68), rgb(127,29,29), rgb(220,38,38), rgb(239,68,68))' }}
          >
            {displayedName}
          </span>
          <span className="inline-block w-1.5 h-8 ml-1 bg-brand-primary animate-pulse align-middle" />
        </h1>

        {/* Subtitle and Bio - always visible */}
        <div className="space-y-4">
          <p className="text-lg sm:text-xl font-semibold text-foreground/80">
            {title}
          </p>

          <p className="text-base text-foreground/60 max-w-xl leading-relaxed mx-auto md:mx-0">
            {bio}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
            {/* Contact Button */}
            <a
              href="#contact"
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-semibold text-sm shadow-md hover:shadow-lg hover:opacity-95 transition-all"
            >
              Get In Touch
            </a>
            
            {/* Resume Button */}
            {resumeUrl && (
              <a
                href={resumeUrl}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-lg border border-card-border bg-card-bg hover:bg-foreground/5 text-foreground font-semibold text-sm transition-all flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download Resume
              </a>
            )}
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center md:justify-start gap-5 pt-4">
            {socialLinks.github && (
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/60 hover:text-brand-primary transition-colors"
                aria-label="GitHub Profile"
              >
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                </svg>
              </a>
            )}
            {socialLinks.linkedin && (
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/60 hover:text-brand-primary transition-colors"
                aria-label="LinkedIn Profile"
              >
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            )}
            {socialLinks.twitter && (
              <a
                href={socialLinks.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/60 hover:text-brand-primary transition-colors"
                aria-label="Twitter Profile"
              >
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
              </svg>
            </a>
          )}
          {socialLinks.email && (
            <a
              href={`mailto:${socialLinks.email}`}
              className="text-foreground/60 hover:text-brand-primary transition-colors"
              aria-label="Send Email"
            >
              <svg className="w-6 h-6 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </div>

      {/* Hero Right Content - Profile Avatar with Glow & Floating animation */}
      <div className="flex-1 flex justify-center items-center animate-fade-in-up delay-200">
        <div className="relative group w-64 h-64 sm:w-72 sm:h-72 animate-float">
          {/* Inner pulsating glow backdrop */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary opacity-30 blur-xl group-hover:opacity-50 transition-opacity" />
          
          {/* Picture Border Wrap */}
          <div className="absolute inset-[-4px] rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary p-[4px] shadow-lg animate-glow">
            {/* The Image itself */}
            <div className="relative w-full h-full rounded-full overflow-hidden bg-zinc-100 dark:bg-zinc-900">
              <Image
                src={profileImage || "/uploads/profile.png"}
                alt={name}
                fill
                priority
                className="object-cover"
                sizes="(max-w-768px) 256px, 288px"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
