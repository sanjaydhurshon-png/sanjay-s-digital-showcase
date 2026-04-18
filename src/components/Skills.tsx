const skillGroups = [
  {
    title: "Frontend",
    skills: [
      { name: "React", level: 80 },
      { name: "JavaScript / TypeScript", level: 78 },
      { name: "HTML & CSS", level: 90 },
      { name: "Tailwind CSS", level: 82 },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js & Express", level: 70 },
      { name: "Python", level: 75 },
      { name: "REST APIs", level: 72 },
      { name: "MongoDB / SQL", level: 65 },
    ],
  },
  {
    title: "Tools & Interests",
    skills: [
      { name: "Git & GitHub", level: 80 },
      { name: "Linux", level: 70 },
      { name: "Cybersecurity / CTF", level: 75 },
      { name: "Problem Solving", level: 88 },
    ],
  },
];

export const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-secondary/30 relative overflow-hidden">
      <div className="absolute inset-0 hero-bg opacity-50" />
      <div className="container relative">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="font-mono text-sm text-primary mb-3 tracking-wider">// MY TOOLKIT</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mb-4">
            Skills & <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Tech I use to bring ideas to life.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="card-gradient border border-border rounded-2xl p-7 shadow-sm hover:shadow-elegant hover:border-primary/40 transition-smooth"
            >
              <h3 className="font-display font-bold text-xl mb-6 gradient-text">{group.title}</h3>
              <div className="space-y-5">
                {group.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2 text-sm">
                      <span className="font-medium">{skill.name}</span>
                      <span className="text-muted-foreground font-mono">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full gradient-bg rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
