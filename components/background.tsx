"use client";

import React from "react";

export default function Background() {
  const circles = Array.from({ length: 6 });

  return (
    <div className="animated-bg" aria-hidden>
      {circles.map((_, i) => (
        <span key={i} className={`bg-blob blob-${i + 1}`} />
      ))}
    </div>
  );
}
