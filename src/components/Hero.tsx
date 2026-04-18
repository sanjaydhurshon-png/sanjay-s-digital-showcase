import { ArrowRight, Download, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Hero = () => {
  const scrollTo = (id: string) => document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden hero-bg">
      {/* Animated blobs */}
      <div className="absolute top-20 -left-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-blob" />
      <div className="absolute bottom-20 -right-20 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-blob" style={{ animationDelay: "4s" }} />
      <div className="absolute top-1/2 left-1/3 w-72 h-72 bg-primary-glow/15 rounded-full blur-3xl animate-blob" style={{ animationDelay: "8s" }} />

      <div className="container relative z-10 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass animate-fade-in">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium">Available for opportunities</span>
          </div>

          <div className="space-y-4 animate-fade-in-up" style={{ animationDelay: "100ms", opacity: 0 }}>
            <p className="font-mono text-sm text-primary tracking-wider">// HELLO WORLD</p>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight">
              I'm <span className="gradient-text">Sanjay</span>
              <br />
              Dhurson.
            </h1>
            <p className="text-xl sm:text-2xl text-muted-foreground font-medium max-w-2xl">
              Aspiring Full-Stack Developer · CTF Enthusiast · Problem Solver
            </p>
          </div>

          <p className="text-lg text-muted-foreground max-w-xl animate-fade-in-up" style={{ animationDelay: "250ms", opacity: 0 }}>
            Building smart, real-world solutions from scratch — one project at a time. 🚀
          </p>

          <div className="flex flex-wrap gap-4 animate-fade-in-up" style={{ animationDelay: "400ms", opacity: 0 }}>
            <Button size="lg" variant="hero" onClick={() => scrollTo("#projects")} className="group">
              View Projects
              <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="/resume.pdf" download="Sanjay_Dhurson_Resume.pdf">
                <Download className="mr-1 h-4 w-4" />
                Download Resume
              </a>
            </Button>
          </div>

          <div className="flex items-center gap-3 pt-2 animate-fade-in-up" style={{ animationDelay: "550ms", opacity: 0 }}>
            <span className="text-sm text-muted-foreground mr-2">Connect:</span>
            {[
              { icon: Github, href: "https://github.com/sanjaydhurshon-png", label: "GitHub" },
              { icon: Linkedin, href: "https://linkedin.com/in/sanjaydhurson", label: "LinkedIn" },
              { icon: Mail, href: "mailto:sanjaydhurshon@gmail.com", label: "Email" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={label}
                className="h-10 w-10 rounded-full bg-card border border-border flex items-center justify-center hover:border-primary hover:text-primary hover:-translate-y-0.5 transition-smooth"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Visual */}
        <div className="lg:col-span-5 relative animate-scale-in" style={{ animationDelay: "300ms", opacity: 0 }}>
          <div className="relative aspect-square max-w-md mx-auto">
            <div className="absolute inset-0 gradient-bg rounded-3xl rotate-6 opacity-80 blur-2xl" />
            <div className="relative card-gradient rounded-3xl border border-border shadow-elegant p-8 h-full flex flex-col justify-between animate-float">
              <div className="flex justify-between items-start">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-destructive/70" />
                  <div className="w-3 h-3 rounded-full bg-accent/70" />
                  <div className="w-3 h-3 rounded-full bg-primary/70" />
                </div>
                <span className="font-mono text-xs text-muted-foreground">~/portfolio</span>
              </div>
              <div className="font-mono text-sm space-y-2">
                <p className="text-muted-foreground">$ whoami</p>
                <p className="gradient-text font-bold text-lg">sanjay_dhurson</p>
                <p className="text-muted-foreground">$ cat skills.txt</p>
                <p>→ React, Node.js, Python</p>
                <p>→ Cybersecurity & CTF</p>
                <p>→ Building cool stuff</p>
                <p className="text-primary">$ <span className="animate-pulse">_</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
