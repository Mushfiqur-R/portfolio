interface Skill {
  id: string;
  name: string;
  category: string;
  level: number;
}

interface SkillsProps {
  skills: Skill[];
}

export default function Skills({ skills }: SkillsProps) {
  const categories = {
    frontend: 'Frontend Development',
    backend: 'Backend & Database',
    tools: 'DevOps & Tools',
  };

  const getSkillsByCategory = (cat: string) => {
    return skills.filter((s) => s.category.toLowerCase() === cat.toLowerCase());
  };

  return (
    <section id="skills" className="relative py-20 px-6 max-w-6xl mx-auto">
      {/* Title */}
      <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
        <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-transparent inline-block">
          Technical Expertise
        </h2>
        <p className="text-base text-foreground/60">
          A list of technologies, libraries, and tools I use to bring ideas to life.
        </p>
      </div>

      {/* Skills Grid */}
      <div className="grid md:grid-cols-3 gap-8">
        {(Object.keys(categories) as Array<keyof typeof categories>).map((catKey, index) => {
          const catSkills = getSkillsByCategory(catKey);
          
          return (
            <div
              key={catKey}
              className="glass p-6 rounded-2xl flex flex-col gap-6 shadow-md hover:shadow-lg hover:border-brand-primary/30 transition-all duration-300"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-lg bg-brand-primary/10 flex items-center justify-center text-brand-primary font-bold">
                  {index + 1}
                </div>
                <h3 className="font-semibold text-lg text-foreground">
                  {categories[catKey]}
                </h3>
              </div>

              {/* Skill Bars */}
              <div className="flex-1 space-y-5">
                {catSkills.length > 0 ? (
                  catSkills.map((skill) => (
                    <div key={skill.id} className="space-y-2">
                      <div className="flex items-center justify-between text-sm font-medium">
                        <span className="text-foreground/80">{skill.name}</span>
                        <span className="text-brand-primary font-semibold">{skill.level}%</span>
                      </div>
                      
                      {/* Progress Bar Container */}
                      <div className="h-2 w-full rounded-full bg-foreground/10 overflow-hidden">
                        {/* Progress Indicator */}
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary transition-all duration-1000 ease-out"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-foreground/45 text-center py-6">
                    No skills added to this category yet.
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
