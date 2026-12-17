"use client";

import * as React from "react";
import Link from "next/link";
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
} from "recharts";
import { ScalesIcon, ArrowSquareOutIcon } from "@phosphor-icons/react";
import { reportData, formatIdNumber, type MemberProfile } from "@/lib/report-data";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

interface MemberCompareDialogProps {
  defaultLeftSlug?: string;
  defaultRightSlug?: string;
  triggerLabel?: string;
  triggerVariant?: "outline" | "default" | "secondary" | "ghost";
  triggerSize?: "sm" | "default";
}

export function MemberCompareDialog({
  defaultLeftSlug = "rasya",
  defaultRightSlug = "evan",
  triggerLabel = "Adu Statistik",
  triggerVariant = "outline",
  triggerSize = "sm",
}: MemberCompareDialogProps) {
  const [open, setOpen] = React.useState(false);
  const [leftSlug, setLeftSlug] = React.useState(defaultLeftSlug);
  const [rightSlug, setRightSlug] = React.useState(defaultRightSlug);

  const left: MemberProfile =
    reportData.members.find((m) => m.slug === leftSlug) ?? reportData.members[0];
  const right: MemberProfile =
    reportData.members.find((m) => m.slug === rightSlug) ?? reportData.members[1];

  const radarData = React.useMemo(() => {
    return left.dnaSeries.map((d, idx) => ({
      dimension: d.dimension,
      leftScore: d.score,
      rightScore: right.dnaSeries[idx]?.score ?? 0,
    }));
  }, [left, right]);

  const chartConfig: ChartConfig = {
    leftScore: {
      label: left.shortName,
      color: "var(--chart-1)",
    },
    rightScore: {
      label: right.shortName,
      color: "var(--chart-2)",
    },
  };

  const rows: { label: string; a: string; b: string; winner: "a" | "b" | "tie" }[] = [
    {
      label: "Total Pesan",
      a: formatIdNumber(left.total),
      b: formatIdNumber(right.total),
      winner: left.total > right.total ? "a" : right.total > left.total ? "b" : "tie",
    },
    {
      label: "Pesan / Hari Aktif",
      a: `${left.msgsPerActiveDay}`,
      b: `${right.msgsPerActiveDay}`,
      winner:
        left.msgsPerActiveDay > right.msgsPerActiveDay
          ? "a"
          : right.msgsPerActiveDay > left.msgsPerActiveDay
          ? "b"
          : "tie",
    },
    {
      label: "Skor Kalong (00-04)",
      a: `${left.nightPct}%`,
      b: `${right.nightPct}%`,
      winner: left.nightPct > right.nightPct ? "a" : right.nightPct > left.nightPct ? "b" : "tie",
    },
    {
      label: "Media & Stiker",
      a: `${left.mediaPct}%`,
      b: `${right.mediaPct}%`,
      winner: left.mediaPct > right.mediaPct ? "a" : right.mediaPct > left.mediaPct ? "b" : "tie",
    },
    {
      label: "Hapus Pesan",
      a: `${left.deletedPct}%`,
      b: `${right.deletedPct}%`,
      winner:
        left.deletedPct > right.deletedPct ? "a" : right.deletedPct > left.deletedPct ? "b" : "tie",
    },
    {
      label: "Skor Medok Jawa",
      a: `${left.javaneseRate}/1k`,
      b: `${right.javaneseRate}/1k`,
      winner:
        left.javaneseRate > right.javaneseRate
          ? "a"
          : right.javaneseRate > left.javaneseRate
          ? "b"
          : "tie",
    },
    {
      label: "Tingkat Misuh",
      a: `${left.profanityRate}/1k`,
      b: `${right.profanityRate}/1k`,
      winner:
        left.profanityRate > right.profanityRate
          ? "a"
          : right.profanityRate > left.profanityRate
          ? "b"
          : "tie",
    },
    {
      label: "Di-mention (@)",
      a: `${formatIdNumber(left.mentionsRecv)}x`,
      b: `${formatIdNumber(right.mentionsRecv)}x`,
      winner:
        left.mentionsRecv > right.mentionsRecv
          ? "a"
          : right.mentionsRecv > left.mentionsRecv
          ? "b"
          : "tie",
    },
  ];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button variant={triggerVariant} size={triggerSize} className="gap-1.5">
            <ScalesIcon className="size-4" aria-hidden="true" />
            <span>{triggerLabel}</span>
          </Button>
        }
      />
      <DialogContent className="sm:max-w-3xl max-h-[90dvh] overflow-y-auto p-6">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl font-bold tracking-tight">
            Adu Statistik DNA Anggota
          </DialogTitle>
          <DialogDescription>
            Pilih dua anggota untuk membandingkan skor persentil DNA karakter (0 sampai 100) dan metrik inti mereka secara langsung.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <div className="space-y-1.5">
            <label
              htmlFor="compare-member-left"
              className="text-xs font-semibold text-foreground flex items-center gap-2"
            >
              <span
                className="inline-block size-2.5 rounded-xs"
                style={{ backgroundColor: "var(--chart-1)" }}
                aria-hidden="true"
              />
              Anggota Pertama
            </label>
            <Select
              value={leftSlug}
              onValueChange={(v) => {
                if (v) setLeftSlug(v);
              }}
            >
              <SelectTrigger id="compare-member-left" className="w-full h-9">
                <SelectValue>
                  #{String(left.rank).padStart(2, "0")} {left.name}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {reportData.members.map((m) => (
                  <SelectItem key={m.slug} value={m.slug}>
                    #{String(m.rank).padStart(2, "0")} {m.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="compare-member-right"
              className="text-xs font-semibold text-foreground flex items-center gap-2"
            >
              <span
                className="inline-block size-2.5 rounded-xs"
                style={{ backgroundColor: "var(--chart-2)" }}
                aria-hidden="true"
              />
              Anggota Kedua
            </label>
            <Select
              value={rightSlug}
              onValueChange={(v) => {
                if (v) setRightSlug(v);
              }}
            >
              <SelectTrigger id="compare-member-right" className="w-full h-9">
                <SelectValue>
                  #{String(right.rank).padStart(2, "0")} {right.name}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {reportData.members.map((m) => (
                  <SelectItem key={m.slug} value={m.slug}>
                    #{String(m.rank).padStart(2, "0")} {m.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center pt-2">
          <div className="md:col-span-6 rounded-md border border-border bg-muted/30 p-3">
            <ChartContainer config={chartConfig} className="h-[280px] w-full aspect-auto">
              <RadarChart
                data={radarData}
                cx="50%"
                cy="50%"
                outerRadius="58%"
                margin={{ top: 10, right: 28, bottom: 10, left: 28 }}
              >
                <PolarGrid stroke="var(--border)" />
                <PolarAngleAxis
                  dataKey="dimension"
                  tick={{ fill: "var(--foreground)", fontSize: 11, fontWeight: 500 }}
                />
                <PolarRadiusAxis
                  angle={30}
                  domain={[0, 100]}
                  tick={false}
                  axisLine={false}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Radar
                  name={left.shortName}
                  dataKey="leftScore"
                  stroke="var(--chart-1)"
                  fill="var(--chart-1)"
                  fillOpacity={0.28}
                  strokeWidth={2}
                />
                <Radar
                  name={right.shortName}
                  dataKey="rightScore"
                  stroke="var(--chart-2)"
                  fill="var(--chart-2)"
                  fillOpacity={0.24}
                  strokeWidth={2}
                />
              </RadarChart>
            </ChartContainer>
          </div>

          <div className="md:col-span-6 space-y-2">
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 pb-1.5 border-b border-border text-xs font-semibold">
              <span className="text-left" style={{ color: "var(--chart-1)" }}>
                {left.shortName} (#{left.rank})
              </span>
              <span className="text-muted-foreground">Metrik</span>
              <span className="text-right" style={{ color: "var(--chart-2)" }}>
                {right.shortName} (#{right.rank})
              </span>
            </div>
            <div className="divide-y divide-border/60">
              {rows.map((r) => (
                <div
                  key={r.label}
                  className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 py-1.5 text-xs"
                >
                  <span
                    className={`font-mono tabular-nums ${
                      r.winner === "a" ? "font-semibold text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {r.a}
                  </span>
                  <span className="text-center text-muted-foreground text-[11px]">{r.label}</span>
                  <span
                    className={`text-right font-mono tabular-nums ${
                      r.winner === "b" ? "font-semibold text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {r.b}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
              <Link
                href={`/rapor/${left.slug}`}
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
              >
                Buka Rapor {left.shortName}
                <ArrowSquareOutIcon className="size-3.5" aria-hidden="true" />
              </Link>
              <Link
                href={`/rapor/${right.slug}`}
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
              >
                Buka Rapor {right.shortName}
                <ArrowSquareOutIcon className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
