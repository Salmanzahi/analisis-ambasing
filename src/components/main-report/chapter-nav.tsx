"use client";

import * as React from "react";

const CHAPTERS = [
  { id: "bab-1", num: "01", label: "Dasar Grup" },
  { id: "bab-2", num: "02", label: "25 Anggota" },
  { id: "bab-3", num: "03", label: "Crush & Pacar" },
  { id: "bab-4", num: "04", label: "Word Cloud" },
  { id: "bab-5", num: "05", label: "Pertemanan" },
  { id: "bab-6", num: "06", label: "5 Era & Hidden" },
  { id: "bab-7", num: "07", label: "Kesimpulan" },
];

export function ChapterNav() {
  const [active, setActive] = React.useState("bab-1");

  React.useEffect(() => {
    const observers: IntersectionObserver[] = [];
    CHAPTERS.forEach((ch) => {
      const el = document.getElementById(ch.id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActive(ch.id);
          });
        },
        { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <div className="sticky top-16 z-30 border-b border-border bg-background/95 backdrop-blur-sm">
      <nav
        aria-label="Daftar bab laporan utama"
        className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 overflow-x-auto no-scrollbar"
      >
        <div className="flex items-center gap-1 py-2 min-w-max">
          {CHAPTERS.map((ch) => {
            const isAct = active === ch.id;
            return (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                onClick={() => setActive(ch.id)}
                className={`inline-flex items-center gap-1.5 rounded-sm px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  isAct
                    ? "bg-primary text-primary-foreground font-semibold"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                <span className="font-mono text-[11px] opacity-80">{ch.num}</span>
                <span>{ch.label}</span>
              </a>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
