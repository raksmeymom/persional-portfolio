"use client";

import React from "react";
import { Image as ImageIcon, Github, ExternalLink } from "lucide-react";

export function Gallery() {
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
      github: "https://github.com/yourusername/poulls-realestate",
      demo: "#",
    },
    {
      src: "/luxinteriors.png",
      title: "LuxInteriors Design Concept",
      description:
        "Gold accents, dark muted luxury tones, and premium high-contrast layouts.",
      github: "https://github.com/yourusername/luxinteriors",
      demo: "#",
    },
  ];

  return (
    <section
      id="gallery"
      className="py-20 px-6 bg-background transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto">
        <div className="space-y-12">
          {/* Section Header */}
          <div className="flex items-center gap-3">
            <ImageIcon className="w-6 h-6 text-primary" />
            <h2 className="text-4xl font-semibold text-foreground">
              Project Recent
            </h2>
          </div>

          <p className="text-muted-foreground max-w-3xl">
            Here are the reference concepts and layouts integrated as style
            sources in this project. We use their vibrant modern colors, layout
            alignments, and aesthetic animations for maximum visual quality.
          </p>

          {/* Cards Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {images.map((img, i) => (
              <div
                key={i}
                className="card-hover border border-border rounded-xl overflow-hidden bg-card transition-all flex flex-col"
              >
                {/* Image */}
                <div className="relative aspect-video w-full overflow-hidden bg-muted group">
                  <img
                    src={img.src}
                    alt={img.title}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Hover overlay with links */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    <a
                      href={img.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/30 rounded-lg text-white text-sm font-medium backdrop-blur-sm transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      Code
                    </a>
                    <a
                      href={img.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-primary/80 hover:bg-primary border border-primary/50 rounded-lg text-primary-foreground text-sm font-medium backdrop-blur-sm transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Demo
                    </a>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-3 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-foreground">
                    {img.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                    {img.description}
                  </p>

                  {/* Bottom links */}
                  <div className="flex items-center gap-3 pt-2 border-t border-border">
                    <a
                      href={img.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors text-sm"
                    >
                      <Github className="w-4 h-4" />
                      View Code
                    </a>
                    <span className="text-border">|</span>
                    <a
                      href={img.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors text-sm"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
