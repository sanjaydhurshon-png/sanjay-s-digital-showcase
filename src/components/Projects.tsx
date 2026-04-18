import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "College Canteen Management System",
    description:
      "A web-based application that simplifies and modernizes the food ordering process within a college campus. Students browse menus, place orders online, and track order status in real time, while canteen staff manage incoming orders and update menus through an admin dashboard.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    live: "https://github.com/sanjaydhurshon-png",
    repo: "https://github.com/sanjaydhurshon-png",
    featured: true,
  },
  {
    title: "CTF Challenge Toolkit",
    description:
      "Personal collection of scripts and writeups for Capture The Flag challenges — focused on web exploitation, cryptography, and forensics. Used for learning and verifying team submissions.",
    tags: ["Python", "Bash", "Cybersecurity"],
    live: "https://github.com/sanjaydhurshon-png",
    repo: "https://github.com/sanjaydhurshon-png",
  },
  {
    title: "Smart Utility Web App",
    description:
      "A small productivity-focused web app built while learning React. Demonstrates component design, state management, and clean responsive UI.",
    tags: ["React", "TypeScript", "Tailwind"],
    live: "https://github.com/sanjaydhurshon-png",
    repo: "https://github.com/sanjaydhurshon-png",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="font-mono text-sm text-primary mb-3 tracking-wider">// MY WORK</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Real things I've built while learning and experimenting.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {projects.map((p, i) => (
            <article
              key={p.title}
              className={`card-gradient border border-border rounded-2xl p-7 flex flex-col shadow-sm hover:shadow-elegant hover:border-primary/50 hover:-translate-y-2 transition-smooth group ${
                p.featured ? "md:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs text-muted-foreground">
                  PROJECT / {String(i + 1).padStart(2, "0")}
                </span>
                {p.featured && (
                  <span className="px-2.5 py-1 text-xs font-medium gradient-bg text-primary-foreground rounded-full">
                    Featured
                  </span>
                )}
              </div>

              <h3 className="font-display text-2xl font-bold mb-3 group-hover:gradient-text transition-smooth">
                {p.title}
              </h3>

              <p className="text-muted-foreground text-sm leading-relaxed mb-5 flex-1">
                {p.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 text-xs font-medium bg-secondary text-secondary-foreground rounded-md font-mono"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex gap-3">
                <Button size="sm" variant="hero" asChild className="flex-1">
                  <a href={p.live} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Demo
                  </a>
                </Button>
                <Button size="sm" variant="outline" asChild className="flex-1">
                  <a href={p.repo} target="_blank" rel="noopener noreferrer">
                    <Github className="h-3.5 w-3.5" />
                    Repo
                  </a>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
