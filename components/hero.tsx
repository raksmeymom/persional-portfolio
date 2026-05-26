"use client";

import { useEffect, useState, useRef } from "react";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";

export function Hero() {
  const [displayText, setDisplayText] = useState("");
  const [mounted, setMounted] = useState(false);
  const fullText =
    "Full-Stack Security Specialist | Penetration Testing & Secure Development";
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Mount trigger for staggered animations
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(t);
  }, []);

  // Typing effect
  useEffect(() => {
    if (!mounted) return;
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
  }, [mounted]);

  // Particle canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      alpha: number;
    }[] = [];
    for (let i = 0; i < 55; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.5 + 0.1,
      });
    }

    let animId: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,208,178,${p.alpha})`;
        ctx.fill();
      });
      // Draw lines between nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(0,208,178,${0.08 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const fadeUp = (delay: string) =>
    `transition-all duration-700 ease-out ${
      mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
    }`;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 py-20 pt-32 bg-background transition-colors duration-300"
    >
      {/* Particle canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ opacity: 0.6 }}
      />

      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[rgba(0,208,178,0.07)] via-transparent to-[rgba(0,100,255,0.05)] pointer-events-none" />

      {/* Animated grid lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,208,178,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,208,178,1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-6xl w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* LEFT — Text Content */}
          <div className="flex flex-col space-y-6">
            {/* Greeting */}
            <div
              className={`space-y-3 ${fadeUp("0ms")}`}
              style={{ transitionDelay: mounted ? "0ms" : "0ms" }}
            >
              <p className="text-muted-foreground text-lg font-mono">
                Hello, World!{" "}
                <span
                  className="inline-block"
                  style={{ animation: "wave 2s ease-in-out infinite" }}
                >
                  👋
                </span>
              </p>
              <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
                Hi, I&apos;m{" "}
                <span
                  className="text-primary relative inline-block"
                  style={{ animation: "shimmer 3s ease-in-out infinite" }}
                >
                  Raksmey
                  {/* Underline accent */}
                  <span
                    className="absolute -bottom-1 left-0 h-0.5 bg-primary rounded-full"
                    style={{
                      width: mounted ? "100%" : "0%",
                      transition: "width 0.8s ease 0.6s",
                    }}
                  />
                </span>
              </h1>
              <h2 className="text-xl md:text-2xl font-semibold text-muted-foreground">
                Full-Stack Security Specialist
              </h2>
            </div>

            {/* Description */}
            <p
              className={`text-muted-foreground text-base leading-relaxed max-w-lg ${fadeUp("")}`}
              style={{ transitionDelay: "150ms" }}
            >
              Penetration testing &amp; secure development expert with 1+ years
              of experience in web application security, cloud architecture, and
              vulnerability assessment.
            </p>

            {/* Typing text */}
            <div
              className={`font-mono text-sm text-primary ${fadeUp("")}`}
              style={{ transitionDelay: "250ms" }}
            >
              <span>{displayText}</span>
              <span className="animate-pulse">▌</span>
            </div>

            {/* CTA Buttons */}
            <div
              className={`flex flex-wrap gap-4 pt-2 ${fadeUp("")}`}
              style={{ transitionDelay: "350ms" }}
            >
              <a
                href="#contact"
                className="group px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-full flex items-center gap-2 text-sm hover:opacity-90 transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:scale-105 active:scale-95"
              >
                Hire Me
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="/resume.pdf"
                download
                className="px-6 py-3 border border-primary/50 text-primary font-semibold rounded-full flex items-center gap-2 text-sm hover:bg-primary/10 transition-all hover:scale-105 active:scale-95 hover:border-primary"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>
            </div>

            {/* Social Links */}
            <div
              className={`flex gap-4 pt-2 ${fadeUp("")}`}
              style={{ transitionDelay: "450ms" }}
            >
              {[
                { href: "https://github.com", icon: Github },
                { href: "https://linkedin.com", icon: Linkedin },
                { href: "mailto:momraksmey5@gmail.com", icon: Mail },
              ].map(({ href, icon: Icon }, i) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground p-2 rounded-full border border-border hover:border-primary hover:text-primary transition-all hover:scale-110 hover:-translate-y-1 active:scale-95"
                  style={{ transitionDelay: `${i * 60}ms` }}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT — Profile Image */}
          <div
            className={`flex items-center justify-center ${fadeUp("")}`}
            style={{ transitionDelay: "200ms" }}
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              {/* Outer rotating ring */}
              <div
                className="absolute inset-0 rounded-full border border-primary/20"
                style={{ animation: "spin 12s linear infinite" }}
              >
                {/* Ring dots */}
                {[0, 90, 180, 270].map((deg) => (
                  <div
                    key={deg}
                    className="absolute w-2 h-2 bg-primary rounded-full"
                    style={{
                      top: "50%",
                      left: "50%",
                      transform: `rotate(${deg}deg) translateX(calc(50% + 2px)) translateY(-50%)`,
                    }}
                  />
                ))}
              </div>

              {/* Second counter-rotating ring */}
              <div
                className="absolute inset-3 rounded-full border border-dashed border-primary/15"
                style={{ animation: "spin 18s linear infinite reverse" }}
              />

              {/* Blob glow */}
              <div
                className="absolute inset-4 bg-primary/20 blur-3xl rounded-full"
                style={{ animation: "pulse-glow 3s ease-in-out infinite" }}
              />

              {/* Blob shape */}
              <div
                className="absolute inset-6 overflow-hidden"
                style={{
                  borderRadius: "60% 40% 55% 45% / 50% 60% 40% 50%",
                  border: "2px solid rgba(0,208,178,0.4)",
                  background:
                    "linear-gradient(135deg, rgba(0,208,178,0.15), rgba(0,100,255,0.1))",
                  animation: "morph 8s ease-in-out infinite",
                }}
              >
                <img
                  src="/image.png"
                  alt="Mom Raksmey"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating badge — Experience */}
              <div
                className="absolute -bottom-3 -left-3 bg-card border border-border rounded-xl px-3 py-2 shadow-lg"
                style={{ animation: "float 4s ease-in-out infinite" }}
              >
                <p className="text-xs text-muted-foreground">Experience</p>
                <p className="text-sm font-bold text-primary">1+ Years</p>
              </div>

              {/* Floating badge — Projects */}
              <div
                className="absolute -top-3 -right-3 bg-card border border-border rounded-xl px-3 py-2 shadow-lg"
                style={{ animation: "float 4s ease-in-out infinite 2s" }}
              >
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

      {/* Keyframe styles */}
      <style>{`
        @keyframes wave {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(20deg); }
          75% { transform: rotate(-10deg); }
        }
        @keyframes shimmer {
          0%, 100% { text-shadow: 0 0 0px rgba(0,208,178,0); }
          50% { text-shadow: 0 0 20px rgba(0,208,178,0.4); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.5; transform: scale(0.95); }
          50% { opacity: 1; transform: scale(1.05); }
        }
        @keyframes morph {
          0%, 100% { border-radius: 60% 40% 55% 45% / 50% 60% 40% 50%; }
          25% { border-radius: 45% 55% 40% 60% / 60% 45% 55% 40%; }
          50% { border-radius: 50% 50% 60% 40% / 40% 50% 50% 60%; }
          75% { border-radius: 55% 45% 45% 55% / 55% 40% 60% 45%; }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}
