import { Code2, Shield, Lightbulb, Rocket } from "lucide-react";

const highlights = [
  { icon: Code2, label: "Full-Stack Dev", desc: "React, Node, Python" },
  { icon: Shield, label: "Cybersecurity", desc: "CTF Challenges" },
  { icon: Lightbulb, label: "Self-Taught", desc: "Learning by doing" },
  { icon: Rocket, label: "Builder", desc: "Real-world apps" },
];

export const About = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="font-mono text-sm text-primary mb-3 tracking-wider">// ABOUT ME</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mb-4">
            From bio-maths to <span className="gradient-text">building software</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="space-y-5 text-lg text-muted-foreground leading-relaxed">
            <p>
              I'm <span className="text-foreground font-semibold">Sanjay Dhurson</span>, a passionate student and aspiring full-stack developer who enjoys building real-world solutions from scratch. I come from a bio-maths background, but my interest in technology pushed me to explore coding and web development on my own.
            </p>
            <p>
              I'm currently focused on developing practical projects like smart systems and web applications that solve everyday problems. I also have a strong interest in <span className="text-foreground font-semibold">cybersecurity</span>, especially Capture The Flag (CTF) challenges.
            </p>
            <p>
              I believe in <span className="text-foreground font-semibold">learning by doing</span> — experimenting, building, and improving with every project. My goal is to become a skilled developer who can create impactful and user-friendly applications.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {highlights.map(({ icon: Icon, label, desc }, i) => (
              <div
                key={label}
                className="card-gradient border border-border rounded-2xl p-6 hover:border-primary/50 hover:-translate-y-1 transition-smooth shadow-sm hover:shadow-elegant group"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="h-12 w-12 rounded-xl gradient-bg flex items-center justify-center mb-4 group-hover:scale-110 transition-smooth">
                  <Icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="font-display font-bold text-lg mb-1">{label}</h3>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
