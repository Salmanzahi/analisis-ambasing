"use client";

import * as React from "react";
import Link from "next/link";
import {
  MagnifyingGlassIcon,
  FilePdfIcon,
  ArrowSquareOutIcon,
  ArrowCounterClockwiseIcon,
} from "@phosphor-icons/react";
import { reportData, formatIdNumber, type MemberProfile } from "@/lib/report-data";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MemberCompareDialog } from "@/components/member-compare-dialog";

type SortOption =
  | "rank"
  | "nightPct"
  | "javaneseRate"
  | "profanityRate"
  | "mediaPct"
  | "deletedPct"
  | "mentionsRecv";

const SORT_LABELS: Record<SortOption, string> = {
  rank: "Peringkat Volume (#1-#25)",
  nightPct: "Paling Kalong (00-04)",
  javaneseRate: "Paling Medok Jawa",
  profanityRate: "Paling Pedas / Misuh",
  mediaPct: "Paling Rajin Stiker/Media",
  deletedPct: "Paling Sering Hapus Pesan",
  mentionsRecv: "Paling Sering Di-mention",
};

const CAMPUS_OPTIONS = [
  "Semua Kampus",
  "ITS",
  "UPN Jatim",
  "UNAIR",
  "PENS / PPNS",
  "UNESA",
  "UT / Kerja / Lainnya",
];

const ROMANCE_OPTIONS = [
  "Semua Status",
  "Punya Pacar",
  "Crush / Gamon",
  "Indikasi Samar",
  "Solo",
];

export function RaporDirectory() {
  const [query, setQuery] = React.useState("");
  const [circle, setCircle] = React.useState<"all" | "0" | "1">("all");
  const [campus, setCampus] = React.useState("Semua Kampus");
  const [romance, setRomance] = React.useState("Semua Status");
  const [sortBy, setSortBy] = React.useState<SortOption>("rank");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = reportData.members.filter((m) => {
      if (circle !== "all" && String(m.communityId) !== circle) return false;
      if (campus !== "Semua Kampus" && m.campusGroup !== campus) return false;
      if (romance !== "Semua Status" && m.romanceTag !== romance) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.dossier.archetype.toLowerCase().includes(q) ||
        m.dossier.tagline.toLowerCase().includes(q) ||
        m.dossier.kampus2026.toLowerCase().includes(q) ||
        m.dossier.peminatanSma.toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === "rank") return a.rank - b.rank;
      return b[sortBy] - a[sortBy];
    });
  }, [query, circle, campus, romance, sortBy]);

  const hasFilters =
    query.trim() !== "" ||
    circle !== "all" ||
    campus !== "Semua Kampus" ||
    romance !== "Semua Status" ||
    sortBy !== "rank";

  const resetAll = () => {
    setQuery("");
    setCircle("all");
    setCampus("Semua Kampus");
    setRomance("Semua Status");
    setSortBy("rank");
  };

  return (
    <div className="space-y-8">
      {/* Control Bar */}
      <div className="rounded-md border border-border bg-card p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="relative flex-1">
            <label htmlFor="rapor-dir-search" className="sr-only">
              Cari anggota rapor personal
            </label>
            <MagnifyingGlassIcon
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              id="rapor-dir-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama, julukan, peminatan SMA, atau kampus 2026..."
              className="pl-9 h-10"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 lg:w-auto">
            <Select value={campus} onValueChange={(v) => v && setCampus(v)}>
              <SelectTrigger aria-label="Filter kampus 2026" className="w-full sm:w-[165px] h-10">
                <SelectValue>{campus}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                {CAMPUS_OPTIONS.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={romance} onValueChange={(v) => v && setRomance(v)}>
              <SelectTrigger aria-label="Filter status asmara" className="w-full sm:w-[155px] h-10">
                <SelectValue>{romance}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                {ROMANCE_OPTIONS.map((r) => (
                  <SelectItem key={r} value={r}>
                    {r}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={sortBy}
              onValueChange={(v) => {
                if (v) setSortBy(v as SortOption);
              }}
            >
              <SelectTrigger aria-label="Urutkan anggota" className="w-full sm:w-[215px] h-10">
                <SelectValue>{SORT_LABELS[sortBy]}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                {(Object.keys(SORT_LABELS) as SortOption[]).map((k) => (
                  <SelectItem key={k} value={k}>
                    {SORT_LABELS[k]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-border/70">
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { key: "all" as const, label: "Semua Circle (25)" },
              { key: "0" as const, label: "Circle 1: Gamer & XII-5 (9)" },
              { key: "1" as const, label: "Circle 2: Gym & Kampus (16)" },
            ].map((opt) => (
              <Button
                key={opt.key}
                size="sm"
                variant={circle === opt.key ? "default" : "outline"}
                onClick={() => setCircle(opt.key)}
              >
                {opt.label}
              </Button>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs text-muted-foreground tabular-nums">
              Menampilkan {filtered.length} / 25 anggota
            </span>
            {hasFilters ? (
              <Button size="sm" variant="ghost" onClick={resetAll} className="gap-1.5">
                <ArrowCounterClockwiseIcon className="size-3.5" aria-hidden="true" />
                Reset
              </Button>
            ) : null}
            <MemberCompareDialog triggerLabel="Adu 2 Anggota" triggerVariant="secondary" />
          </div>
        </div>
      </div>

      {/* Empty State (R-27) */}
      {filtered.length === 0 ? (
        <div className="rounded-md border border-dashed border-border bg-card py-16 px-6 text-center space-y-3">
          <p className="font-heading text-lg font-bold text-foreground">
            Tidak ada anggota yang sesuai filter saat ini
          </p>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            Coba longgarkan pencarian nama, kampus, atau status asmara untuk menampilkan kembali 25 rapor personal.
          </p>
          <Button variant="default" onClick={resetAll} className="mt-2">
            Reset Semua Filter
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((m: MemberProfile) => {
            const yrSum = Math.max(1, m.years["2024"] + m.years["2025"] + m.years["2026"]);
            const p24 = (m.years["2024"] / yrSum) * 100;
            const p25 = (m.years["2025"] / yrSum) * 100;
            const p26 = (m.years["2026"] / yrSum) * 100;

            return (
              <article
                key={m.slug}
                className="rounded-md border border-border bg-card p-5 flex flex-col justify-between gap-4 hover:border-primary/60 transition-colors"
              >
                <div className="space-y-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="flex size-11 shrink-0 items-center justify-center rounded-md font-heading text-sm font-bold text-white"
                        style={{
                          backgroundColor:
                            m.communityId === 0 ? "var(--chart-1)" : "var(--chart-2)",
                        }}
                        aria-hidden="true"
                      >
                        {m.initials}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-semibold text-primary">
                            #{String(m.rank).padStart(2, "0")}
                          </span>
                          <h2 className="font-heading text-base font-bold text-foreground truncate">
                            {m.name}
                          </h2>
                        </div>
                        <p className="text-xs font-medium text-muted-foreground truncate">
                          {m.dossier.archetype}
                        </p>
                      </div>
                    </div>
                    <Badge variant="outline" className="font-mono text-[10px] shrink-0">
                      {m.campusGroup}
                    </Badge>
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 italic">
                    &ldquo;{m.dossier.tagline}&rdquo;
                  </p>

                  {/* Key Metrics Strip */}
                  <div className="grid grid-cols-3 gap-2 rounded-sm bg-muted/55 p-2.5 text-center">
                    <div>
                      <p className="text-[10px] text-muted-foreground">Total Chat</p>
                      <p className="font-mono text-xs font-semibold tabular-nums">
                        {formatIdNumber(m.total)}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-muted-foreground">Kalong</p>
                      <p className="font-mono text-xs font-semibold tabular-nums">
                        {m.nightPct}%
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-muted-foreground">Medok / Misuh</p>
                      <p className="font-mono text-xs font-semibold tabular-nums">
                        {Math.round(m.javaneseRate)} / {Math.round(m.profanityRate)}
                      </p>
                    </div>
                  </div>

                  {/* Proportional 2024/2025/2026 bar */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-mono text-muted-foreground tabular-nums">
                      <span>&apos;24: {formatIdNumber(m.years["2024"])}</span>
                      <span>&apos;25: {formatIdNumber(m.years["2025"])}</span>
                      <span>&apos;26: {formatIdNumber(m.years["2026"])}</span>
                    </div>
                    <div className="flex h-1.5 w-full overflow-hidden rounded-xs bg-muted">
                      <div style={{ width: `${p24}%`, backgroundColor: "var(--chart-2)" }} />
                      <div style={{ width: `${p25}%`, backgroundColor: "var(--chart-4)" }} />
                      <div style={{ width: `${p26}%`, backgroundColor: "var(--chart-1)" }} />
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-border/70">
                  <Link
                    href={`/rapor/${m.slug}`}
                    className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-md bg-primary px-3 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
                  >
                    <span>Baca Rapor Lengkap</span>
                    <ArrowSquareOutIcon className="size-3.5" aria-hidden="true" />
                  </Link>
                  <a
                    href={m.pdfUrl}
                    download
                    aria-label={`Unduh PDF Rapor Personal ${m.name}`}
                    className="inline-flex h-9 items-center justify-center gap-1 rounded-md border border-border bg-background px-3 text-xs font-medium text-foreground hover:bg-muted transition-colors"
                  >
                    <FilePdfIcon className="size-4 text-primary" aria-hidden="true" />
                    <span>PDF</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
