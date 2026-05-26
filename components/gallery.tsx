"use client";

import React from "react";
import { Image as ImageIcon } from "lucide-react";

export function Gallery() {
  const images = [
    {
      src: "/showcase.jpg",
      title: "Showcase Hero View",
      description:
        "Visual highlighting modern portfolios, sleek UI cards, 3D elements, and bright styling accents.",
    },
    {
      src: "/pulls.png",
      title: "Poulls Real Estate Concept",
      description:
        "Organic styling with warm tones, full-screen image cards, and premium responsive headers.",
    },
    {
      src: "/luxinteriors.png",
      title: "LuxInteriors Design Concept",
      description:
        "Gold accents, dark muted luxury tones, and premium high-contrast layouts.",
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
              Inspiration Gallery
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
                className="card-hover border border-border rounded-xl overflow-hidden bg-card transition-all"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-muted flex items-center justify-center">
                  <img
                    src={img.src}
                    alt={img.title}
                    className="object-cover w-full h-full hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <h3 className="text-xl font-bold text-foreground">
                    {img.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {img.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
