"use client";

import { useEffect, useState } from "react";

export default function Preloader() {
  const [leaving, setLeaving] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setLeaving(true));
    const timeout = window.setTimeout(() => setHidden(true), 250);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-sidebar transition-opacity duration-200 motion-reduce:transition-none ${
        leaving ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-white/20 border-t-[var(--accent)] motion-reduce:animate-none" />
    </div>
  );
}
