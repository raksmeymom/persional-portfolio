"use client";

import React, { useRef, useState, useEffect } from "react";
import {
  Image as ImageIcon,
  Github,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const images = [
  {
    src: "/showcase.jpg",
    title: "Showcase Hero View",
    description:
      "Visual highlighting modern portfolios, sleek UI cards, 3D elements, and bright styling accents.",
    github: "https://github.com/yourusername/showcase-hero",
    demo: "#",
  },
  {
    src: "/pulls.png",
    title: "Poulls Real Estate Concept",
    description:
      "Organic styling with warm tones, full-screen image cards, and premium responsive headers.",
    github: "https://github.com/raksmeymom/Poulls",
    demo: "#",
  },
  {
    src: "/luxinteriors.png",
    title: "LuxInteriors Design Concept",
    description:
      "Gold accents, dark muted luxury tones, and premium high-contrast layouts.",
    github: "https://github.com/raksmeymom/LuxInteriors",
    demo: "#",
  },
  {
    src: "/auto-offensive.png",
    title: "Auto Offensive Security",
    description:
      "PaaS designed to automate penetration testing, vulnerability assessment, and security reporting.",
    github: "https://github.com/ITProfessional-Gen01/auto-offensive-frontend",
    demo: "#",
  },
  {
    src: "/CodeCompass.png",
    title: "CodeCompass",
    description:
      "Interactive platform with coding challenges and exercises to improve programming skills.",
    github: "https://github.com/FSWD-GEN-01/code-compass-frontend",
    demo: "#",
  },
];

const VISIBLE = 3;
const AUTO_INTERVAL = 3000;

export function Gallery() {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const max = images.length - VISIBLE;

  const goTo = (idx: number) => {
    setCurrent(Math.max(0, Math.min(idx, max)));
  };

  const startAuto = () => {
    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev < max ? prev + 1 : 0));
    }, AUTO_INTERVAL);
  };

  useEffect(() => {
    startAuto();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handleNav = (dir: number) => {
    if (timerRef.current) clearInterval(timerRef.current);
    goTo(current + dir);
    startAuto();
  };

  return (
    <section
      id="gallery"
      className="py-20 px-6 bg-background transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="flex items-center gap-3">
          <ImageIcon className="w-6 h-6 text-primary" />
          <h2 className="text-4xl font-semibold text-foreground">
            Project Recent
          </h2>
        </div>
        {/* <p className="text-muted-foreground max-w-3xl">
          Here are the reference concepts and layouts integrated as style
          sources in this project.
        </p> */}

        {/* Carousel */}
        <div className="overflow-hidden">
          <div
            className="flex gap-5 transition-transform duration-500 ease-[cubic-bezier(.4,0,.2,1)]"
            style={{
              transform: `translateX(calc(-${current} * (100% / ${VISIBLE} + 20px / ${VISIBLE} * (${VISIBLE} - 1) / ${VISIBLE})))`,
            }}
          >
            {images.map((img, i) => (
              <div
                key={i}
                className="min-w-[calc(33.333%-14px)] border border-border rounded-xl overflow-hidden bg-card flex flex-col hover:-translate-y-1 transition-transform duration-200"
              >
                <div className="relative aspect-video overflow-hidden bg-muted group">
                  <img
                    src={img.src}
                    alt={img.title}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    <a
                      href={img.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-3 py-2 bg-white/10 hover:bg-white/20 border border-white/30 rounded-lg text-white text-sm backdrop-blur-sm"
                    >
                      <Github className="w-4 h-4" /> Code
                    </a>
                    <a
                      href={img.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-3 py-2 bg-primary/80 hover:bg-primary border border-primary/50 rounded-lg text-primary-foreground text-sm backdrop-blur-sm"
                    >
                      <ExternalLink className="w-4 h-4" /> Demo
                    </a>
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-base font-bold text-foreground truncate">
                    {img.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mt-1 line-clamp-2 flex-1">
                    {img.description}
                  </p>
                  <div className="flex items-center gap-3 pt-3 mt-3 border-t border-border">
                    <a
                      href={img.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-muted-foreground hover:text-primary text-sm transition-colors"
                    >
                      <Github className="w-4 h-4" /> View Code
                    </a>
                    <span className="text-border">|</span>
                    <a
                      href={img.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-muted-foreground hover:text-primary text-sm transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" /> Live Demo
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between px-1">
          <div className="flex gap-2">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  if (timerRef.current) clearInterval(timerRef.current);
                  goTo(i);
                  startAuto();
                }}
                className={`h-2 rounded-full transition-all duration-300 ${i === current ? "w-6 bg-primary" : "w-2 bg-border"}`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => handleNav(-1)}
              disabled={current === 0}
              className="w-9 h-9 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-colors disabled:opacity-30"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => handleNav(1)}
              disabled={current >= max}
              className="w-9 h-9 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-colors disabled:opacity-30"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
