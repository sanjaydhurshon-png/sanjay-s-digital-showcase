import { Download, FileText, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Resume = () => {
  return (
    <section id="resume" className="py-24 bg-secondary/30 relative overflow-hidden">
      <div className="absolute inset-0 hero-bg opacity-40" />
      <div className="container relative">
        <div className="max-w-4xl mx-auto card-gradient border border-border rounded-3xl p-8 sm:p-12 shadow-elegant">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 gradient-bg rounded-2xl rotate-6 blur-xl opacity-60" />
                <div className="relative h-32 w-32 rounded-2xl gradient-bg flex items-center justify-center shadow-elegant animate-float">
                  <FileText className="h-16 w-16 text-primary-foreground" />
                </div>
              </div>
            </div>
            <div className="md:col-span-2 text-center md:text-left">
              <p className="font-mono text-sm text-primary mb-3 tracking-wider">// RESUME</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
                Want the <span className="gradient-text">full story?</span>
              </h2>
              <p className="text-muted-foreground mb-6">
                Grab my latest resume — full breakdown of skills, education, and projects.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Button size="lg" variant="hero" asChild>
                  <a href="/resume.pdf" download="Sanjay_Dhurson_Resume.pdf">
                    <Download className="h-4 w-4" />
                    Download PDF
                  </a>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                    <Eye className="h-4 w-4" />
                    View Online
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
