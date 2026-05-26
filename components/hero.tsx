"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";

export function Hero() {
  const [displayText, setDisplayText] = useState("");
  const fullText =
    "Full-Stack Security Specialist | Penetration Testing & Secure Development";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 40);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 py-20 pt-32 bg-background transition-colors duration-300"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(0,208,178,0.05)] via-transparent to-transparent pointer-events-none" />

      <div className="relative max-w-6xl w-full space-y-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Profile Section */}
          <div className="md:col-span-1 flex flex-col items-center space-y-6 md:col-start-1">
            <div className="w-48 h-48 rounded-2xl bg-gradient-to-br from-primary to-secondary p-1 flex items-center justify-center shadow-2xl">
              <div className="w-full h-full rounded-2xl overflow-hidden bg-card flex items-center justify-center">
                <img
                  src="/profile.jpg"
                  alt="Mom Raksmey Security Profile"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="text-center space-y-3">
              <h2 className="text-4xl font-bold text-foreground">
                Mom Raksmey Security
              </h2>
              <p className="text-lg text-muted-foreground">
                Full-Stack Security Specialist
              </p>
              <p className="text-sm text-muted-foreground max-w-xs">
                Penetration Testing &amp; Secure Development Expert
              </p>
            </div>
            <div className="flex gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="icon-hover text-muted-foreground p-2 rounded-lg hover:bg-primary/10"
              >
                <Github className="w-6 h-6" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="icon-hover text-muted-foreground p-2 rounded-lg hover:bg-primary/10"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href="mailto:security@example.com"
                className="icon-hover text-muted-foreground p-2 rounded-lg hover:bg-primary/10"
              >
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Terminal Content */}
          <div className="md:col-span-1 space-y-6">
            <div className="border border-border rounded-lg bg-card/50 backdrop-blur-sm overflow-hidden">
              <div className="bg-card px-4 py-3 border-b border-border flex items-center gap-2">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-destructive" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-primary" />
                </div>
                <div className="text-xs text-muted-foreground font-mono ml-4">
                  security@portfolio
                </div>
              </div>
              <div className="p-6 space-y-4 font-mono text-sm">
                <div className="text-muted-foreground">
                  <span className="text-primary">~/projects $</span> whoami
                </div>
                <div className="text-foreground">raksmey-security</div>
                <div className="pt-2 text-muted-foreground">
                  <span className="text-primary">~/projects $</span> cat
                  profile.txt
                </div>
                <div className="space-y-2 text-foreground text-xs leading-relaxed">
                  <div>
                    Full-Stack Security Specialist with 5+ years of experience
                  </div>
                  <div>
                    Expertise: Web Application Security | Cloud Architecture |
                    DevOps
                  </div>
                  <div>
                    Specialization: Penetration Testing &amp; Vulnerability
                    Assessment
                  </div>
                </div>
                <div className="pt-2">
                  <span className="text-primary typing-text">
                    {displayText}
                  </span>
                  <span className="terminal-cursor">▌</span>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <a
                href="#portfolio"
                className="group btn-primary-hover px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg flex items-center justify-center gap-2 text-sm"
              >
                View My Work
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#contact"
                className="btn-secondary-hover px-6 py-3 border border-primary text-primary font-semibold rounded-lg text-sm"
              >
                Get In Touch
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="text-primary font-mono text-sm">
          ↓ Scroll to explore
        </div>
      </div>
    </section>
  );
}
