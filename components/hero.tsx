"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";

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
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[rgba(0,208,178,0.07)] via-transparent to-[rgba(0,100,255,0.05)] pointer-events-none" />

      <div className="relative max-w-6xl w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* LEFT — Text Content */}
          <div className="flex flex-col space-y-6">
            {/* Greeting */}
            <div className="space-y-3">
              <p className="text-muted-foreground text-lg font-mono">
                Hello, World! 👋
              </p>
              <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
                Hi, I&apos;m <span className="text-primary">Raksmey</span>
              </h1>
              <h2 className="text-xl md:text-2xl font-semibold text-muted-foreground">
                Full-Stack Security Specialist
              </h2>
            </div>

            {/* Description */}
            <p className="text-muted-foreground text-base leading-relaxed max-w-lg">
              Penetration testing &amp; secure development expert with 1+ years
              of experience in web application security, cloud architecture, and
              vulnerability assessment.
            </p>

            {/* Typing text */}
            <div className="font-mono text-sm text-primary">
              <span>{displayText}</span>
              <span className="animate-pulse">▌</span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#contact"
                className="group px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-full flex items-center gap-2 text-sm hover:opacity-90 transition-opacity shadow-lg shadow-primary/25"
              >
                Hire Me
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="/resume.pdf"
                download
                className="px-6 py-3 border border-primary/50 text-primary font-semibold rounded-full flex items-center gap-2 text-sm hover:bg-primary/10 transition-colors"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-2">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground p-2 rounded-full border border-border hover:border-primary hover:text-primary transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground p-2 rounded-full border border-border hover:border-primary hover:text-primary transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:security@example.com"
                className="text-muted-foreground p-2 rounded-full border border-border hover:border-primary hover:text-primary transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* RIGHT — Profile Image in Blob */}
          <div className="flex items-center justify-center">
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              {/* Blob glow */}
              <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full scale-90" />
              {/* Blob shape */}
              <div
                className="relative w-full h-full overflow-hidden"
                style={{
                  borderRadius: "60% 40% 55% 45% / 50% 60% 40% 50%",
                  border: "3px solid rgba(0,208,178,0.4)",
                  background:
                    "linear-gradient(135deg, rgba(0,208,178,0.15), rgba(0,100,255,0.1))",
                }}
              >
                <img
                  src="/profile.jpg"
                  alt="Mom Raksmey"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-3 -left-3 bg-card border border-border rounded-xl px-3 py-2 shadow-lg">
                <p className="text-xs text-muted-foreground">Experience</p>
                <p className="text-sm font-bold text-primary">1+ Years</p>
              </div>
              {/* Floating badge 2 */}
              <div className="absolute -top-3 -right-3 bg-card border border-border rounded-xl px-3 py-2 shadow-lg">
                <p className="text-xs text-muted-foreground">Projects</p>
                <p className="text-sm font-bold text-primary">10+</p>
              </div>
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
