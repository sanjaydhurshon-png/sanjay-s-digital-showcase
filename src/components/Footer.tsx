import { Github, Linkedin, Mail, Heart } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="border-t border-border py-10">
      <div className="container flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground flex items-center gap-1.5">
          Built with <Heart className="h-3.5 w-3.5 text-primary fill-primary" /> by{" "}
          <span className="font-semibold gradient-text">Sanjay Dhurson</span>
          <span className="ml-2">© {new Date().getFullYear()}</span>
        </p>
        <div className="flex items-center gap-2">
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
              className="h-9 w-9 rounded-lg bg-card border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-smooth"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};
