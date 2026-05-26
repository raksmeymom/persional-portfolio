import { Github, Linkedin, Twitter, Mail, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12 px-6 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="font-mono font-semibold text-xl text-primary neon-glow">
              &gt;_SECURITY
            </div>
            <p className="text-muted-foreground text-sm">
              Full-stack security specialist | Penetration testing & secure
              development.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground uppercase tracking-wider text-sm">
              Navigation
            </h4>
            <div className="space-y-2">
              <a
                href="#about"
                className="link-hover text-muted-foreground text-sm block"
              >
                About
              </a>
              <a
                href="#portfolio"
                className="link-hover text-muted-foreground text-sm block"
              >
                Portfolio
              </a>
              <a
                href="#contact"
                className="link-hover text-muted-foreground text-sm block"
              >
                Contact
              </a>
            </div>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground uppercase tracking-wider text-sm">
              Resources
            </h4>
            <div className="space-y-2">
              <a
                href="#"
                className="link-hover text-muted-foreground text-sm block"
              >
                Security Blog
              </a>
              <a
                href="#"
                className="link-hover text-muted-foreground text-sm block"
              >
                CVE Research
              </a>
              <a
                href="#"
                className="link-hover text-muted-foreground text-sm block"
              >
                Tools & Scripts
              </a>
            </div>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground uppercase tracking-wider text-sm">
              Follow
            </h4>
            <div className="flex gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="icon-hover text-muted-foreground"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="icon-hover text-muted-foreground"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/mey52_025?igsh=MWk0ZzNkYzNjbGN2MA=="
                target="_blank"
                rel="noopener noreferrer"
                className="icon-hover text-muted-foreground"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="mailto:momraksmey5@gmail.com"
                className="icon-hover text-muted-foreground"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-muted-foreground text-sm">
            <p>&copy; 2025 Security Specialist. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="link-hover">
                Privacy Policy
              </a>
              <a href="#" className="link-hover">
                Terms of Service
              </a>
              <a href="#" className="link-hover">
                Disclosure Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
