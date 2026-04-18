import { useState } from "react";
import { Mail, Github, Linkedin, Send, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const EMAIL = "sanjaydhurshon@gmail.com";

export const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all fields");
      return;
    }
    // Open user's mail client with prefilled content
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    toast.success("Opening your email client...");
  };

  return (
    <section id="contact" className="py-24">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="font-mono text-sm text-primary mb-3 tracking-wider">// GET IN TOUCH</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mb-4">
            Let's build <span className="gradient-text">something great</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Have a project, idea, or just want to say hi? Drop a message.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 max-w-6xl mx-auto">
          {/* Info */}
          <div className="lg:col-span-2 space-y-4">
            <a
              href={`mailto:${EMAIL}`}
              className="flex items-center gap-4 p-5 card-gradient border border-border rounded-2xl hover:border-primary/50 hover:-translate-y-0.5 transition-smooth group"
            >
              <div className="h-11 w-11 rounded-xl gradient-bg flex items-center justify-center shrink-0">
                <Mail className="h-5 w-5 text-primary-foreground" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider">Email</p>
                <p className="font-medium truncate group-hover:text-primary transition-smooth">{EMAIL}</p>
              </div>
            </a>

            <a
              href="https://github.com/sanjaydhurshon-png"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 card-gradient border border-border rounded-2xl hover:border-primary/50 hover:-translate-y-0.5 transition-smooth group"
            >
              <div className="h-11 w-11 rounded-xl gradient-bg flex items-center justify-center shrink-0">
                <Github className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider">GitHub</p>
                <p className="font-medium group-hover:text-primary transition-smooth">@sanjaydhurshon-png</p>
              </div>
            </a>

            <a
              href="https://linkedin.com/in/sanjaydhurson"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 card-gradient border border-border rounded-2xl hover:border-primary/50 hover:-translate-y-0.5 transition-smooth group"
            >
              <div className="h-11 w-11 rounded-xl gradient-bg flex items-center justify-center shrink-0">
                <Linkedin className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider">LinkedIn</p>
                <p className="font-medium group-hover:text-primary transition-smooth">Connect with me</p>
              </div>
            </a>

            <div className="flex items-center gap-4 p-5 card-gradient border border-border rounded-2xl">
              <div className="h-11 w-11 rounded-xl bg-secondary flex items-center justify-center shrink-0">
                <MapPin className="h-5 w-5 text-foreground" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider">Location</p>
                <p className="font-medium">India · Open to remote</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-3 card-gradient border border-border rounded-2xl p-7 sm:p-8 space-y-5 shadow-sm"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
                <Input
                  id="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                <Input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
              <Textarea
                id="message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project or idea..."
                rows={6}
                required
              />
            </div>
            <Button type="submit" variant="hero" size="lg" className="w-full sm:w-auto">
              <Send className="h-4 w-4" />
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};
