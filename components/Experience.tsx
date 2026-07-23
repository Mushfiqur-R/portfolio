interface Experience {
  id: string;
  role: string;
  company: string;
  duration: string;
  description: string;
}

interface ExperienceProps {
  experiences: Experience[];
}

export default function Experience({ experiences }: ExperienceProps) {
  return (
    <section id="experience" className="relative py-20 px-6 max-w-4xl mx-auto">
      {/* Title */}
      <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
        <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-transparent inline-block">
          Professional Journey
        </h2>
        <p className="text-base text-foreground/60">
          A summary of my professional employment and consulting history.
        </p>
      </div>

      {/* Timeline */}
      <div className="relative border-l border-card-border ml-4 sm:ml-6 space-y-12">
        {experiences.length > 0 ? (
          experiences.map((exp, idx) => (
            <div key={exp.id} className="relative pl-8 sm:pl-10 group">
              {/* Timeline Indicator Dot */}
              <div className="absolute -left-[9px] top-1.5 h-4 h-4 rounded-full border-[3px] border-background bg-brand-primary group-hover:scale-125 transition-transform duration-300 shadow-md shadow-brand-primary/25" />
              
              {/* Card Container */}
              <div className="glass p-6 rounded-2xl shadow-sm hover:shadow-md hover:border-brand-primary/20 transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="font-bold text-lg text-foreground group-hover:text-brand-primary transition-colors">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-semibold text-foreground/75">
                      {exp.company}
                    </p>
                  </div>
                  
                  {/* Duration Label */}
                  <span className="inline-block px-3 py-1 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-semibold self-start sm:self-center">
                    {exp.duration}
                  </span>
                </div>
                
                <p className="text-sm text-foreground/65 leading-relaxed whitespace-pre-wrap">
                  {exp.description}
                </p>
              </div>
            </div>
          ))
        ) : (
          <div className="pl-8 text-sm text-foreground/45">
            No professional experience added yet.
          </div>
        )}
      </div>
    </section>
  );
}
