"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  FilePdfIcon,
  FlameIcon,
  CompassIcon,
  QuotesIcon,
  HeartHalfIcon,
} from "@phosphor-icons/react";
import { reportData, formatIdNumber, type MemberProfile } from "@/lib/report-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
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
import { MemberCompareDialog } from "@/components/member-compare-dialog";

const dnaConfig: ChartConfig = {
  score: { label: "Skor Persentil", color: "var(--chart-1)" },
};

const circadianConfig: ChartConfig = {
  memberPct: { label: "Aktivitasmu (%)", color: "var(--chart-1)" },
  groupPct: { label: "Rata-Rata Grup (%)", color: "var(--chart-2)" },
};

const quarterConfig: ChartConfig = {
  count: { label: "Total Pesan", color: "var(--chart-2)" },
};

const topicConfig: ChartConfig = {
  rate: { label: "Per 1.000 Pesan", color: "var(--chart-3)" },
};

const CLOUD_COLORS = [
  "var(--foreground)",
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
];

interface RaporPersonalViewProps {
  member: MemberProfile;
  prevMember: MemberProfile | null;
  nextMember: MemberProfile | null;
}

export function RaporPersonalView({
  member,
  prevMember,
  nextMember,
}: RaporPersonalViewProps) {
  const router = useRouter();
  const [wcView, setWcView] = React.useState<"interactive" | "spiral">("interactive");
  const [pickedWord, setPickedWord] = React.useState<{
    word: string;
    weight: number;
    rank: number;
  } | null>(null);

  const topBestieSlug = member.topBesties[0]?.slug || (member.slug === "rasya" ? "evan" : "rasya");
  const top8Topics = member.topicSeries.slice(0, 8);
  const maxBestieCount = member.topBesties[0]?.count ?? 1;

  const cloudWords = React.useMemo(() => {
    const src = member.wordcloudTop.slice(0, 34);
    const maxW = src[0]?.weight ?? 1;
    const minW = src[src.length - 1]?.weight ?? 0.1;
    return src
      .map((item, idx) => ({
        ...item,
        rank: idx + 1,
        norm: maxW === minW ? 1 : (item.weight - minW) / (maxW - minW),
        hash: (idx * 19 + item.word.length * 11) % 100,
      }))
      .sort((a, b) => a.hash - b.hash);
  }, [member.wordcloudTop]);

  return (
    <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* Top Breadcrumb + Quick Member Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-foreground">
            Laporan Utama
          </Link>
          <span>/</span>
          <Link href="/rapor" className="hover:text-foreground">
            Rapor Personal
          </Link>
          <span>/</span>
          <span className="font-semibold text-foreground">{member.name}</span>
        </nav>

        <div className="flex flex-wrap items-center gap-2">
          <Select
            value={member.slug}
            onValueChange={(v) => {
              if (v && v !== member.slug) router.push(`/rapor/${v}`);
            }}
          >
            <SelectTrigger aria-label="Pindah ke rapor anggota lain" className="w-[210px] h-9 bg-card">
              <SelectValue>
                #{String(member.rank).padStart(2, "0")} {member.name}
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

          <MemberCompareDialog
            defaultLeftSlug={member.slug}
            defaultRightSlug={topBestieSlug}
            triggerLabel="Adu vs Bestie"
            triggerVariant="outline"
            triggerSize="default"
          />

          <a
            href={member.pdfUrl}
            download
            className="inline-flex h-9 items-center gap-1.5 rounded-md bg-primary px-3.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            <FilePdfIcon className="size-4" aria-hidden="true" />
            <span>Unduh PDF (2 Hal.)</span>
          </a>
        </div>
      </div>

      {/* Personal Editorial Hero */}
      <section className="rounded-md border border-border bg-card p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="flex items-start gap-4 sm:gap-5">
            <div
              className="flex size-16 sm:size-20 shrink-0 items-center justify-center rounded-md font-heading text-xl sm:text-2xl font-extrabold text-white"
              style={{
                backgroundColor:
                  member.communityId === 0 ? "var(--chart-1)" : "var(--chart-2)",
              }}
              aria-hidden="true"
            >
              {member.initials}
            </div>
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="default" className="font-mono text-xs">
                  PERINGKAT #{String(member.rank).padStart(2, "0")} / 25
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  {member.dossier.tier}
                </Badge>
              </div>
              <h1 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
                {member.name}
              </h1>
              <p className="text-sm sm:text-base font-semibold text-primary">
                {member.dossier.archetype}
              </p>
              <p className="text-sm text-muted-foreground italic max-w-2xl">
                &ldquo;{member.dossier.tagline}&rdquo;
              </p>
            </div>
          </div>

          <div className="rounded-md border border-border bg-background px-5 py-4 flex lg:flex-col items-center lg:items-end justify-between gap-2 shrink-0 min-w-[180px]">
            <div className="text-left lg:text-right">
              <p className="text-xs text-muted-foreground">Kontribusi Grup</p>
              <p className="font-mono text-2xl sm:text-3xl font-bold text-primary tabular-nums">
                {member.pctGroup}%
              </p>
            </div>
            <p className="font-mono text-xs text-muted-foreground tabular-nums">
              {formatIdNumber(member.total)} pesan total
            </p>
          </div>
        </div>

        {/* Metadata Strip */}
        <div className="flex flex-wrap gap-2 pt-4 border-t border-border text-xs">
          <span className="rounded-sm bg-muted px-2.5 py-1">
            <strong className="text-foreground">SMA:</strong>{" "}
            <span className="text-muted-foreground">{member.dossier.peminatanSma}</span>
          </span>
          <span className="rounded-sm bg-muted px-2.5 py-1">
            <strong className="text-foreground">2026:</strong>{" "}
            <span className="text-muted-foreground">{member.dossier.kampus2026}</span>
          </span>
          <span className="rounded-sm bg-muted px-2.5 py-1">
            <strong className="text-foreground">Jejaring:</strong>{" "}
            <span className="text-muted-foreground">{member.circleLabel}</span>
          </span>
          <span className="rounded-sm bg-muted px-2.5 py-1 font-mono tabular-nums">
            <strong className="font-sans text-foreground">Aktif:</strong> {member.firstDt} s.d.{" "}
            {member.lastDt} ({member.activeDays} hari)
          </span>
          {member.altMsgs > 0 ? (
            <span className="rounded-sm bg-accent px-2.5 py-1 text-accent-foreground font-medium">
              +{formatIdNumber(member.altMsgs)} pesan akun alt digabung
            </span>
          ) : null}
        </div>
      </section>

      {/* 6 Core Personal KPI Readouts */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border border-border rounded-md overflow-hidden bg-card divide-y sm:divide-y-0 divide-x divide-border">
        <div className="p-4 space-y-0.5">
          <p className="text-[11px] text-muted-foreground">Total Pesan</p>
          <p className="font-mono text-xl font-bold tabular-nums">{formatIdNumber(member.total)}</p>
          <p className="text-[11px] text-muted-foreground">{member.msgsPerActiveDay}/hari aktif</p>
        </div>
        <div className="p-4 space-y-0.5">
          <p className="text-[11px] text-muted-foreground">Jam Puncak</p>
          <p className="font-mono text-xl font-bold tabular-nums">
            {String(member.peakHour).padStart(2, "0")}.00
          </p>
          <p className="text-[11px] text-muted-foreground">Kalong: {member.nightPct}%</p>
        </div>
        <div className="p-4 space-y-0.5">
          <p className="text-[11px] text-muted-foreground">Kata / Chat</p>
          <p className="font-mono text-xl font-bold tabular-nums">{member.avgWords}</p>
          <p className="text-[11px] text-muted-foreground">
            Burst {member.avgBurst}x (max {member.maxBurst})
          </p>
        </div>
        <div className="p-4 space-y-0.5">
          <p className="text-[11px] text-muted-foreground">Media / Stiker</p>
          <p className="font-mono text-xl font-bold tabular-nums">{member.mediaPct}%</p>
          <p className="text-[11px] text-muted-foreground">Tanya: {member.questionPct}%</p>
        </div>
        <div className="p-4 space-y-0.5">
          <p className="text-[11px] text-muted-foreground">Hapus Pesan</p>
          <p
            className={`font-mono text-xl font-bold tabular-nums ${
              member.deletedPct >= 5 ? "text-destructive" : ""
            }`}
          >
            {member.deletedPct}%
          </p>
          <p className="text-[11px] text-muted-foreground">
            {formatIdNumber(member.deletedCount)} ditarik
          </p>
        </div>
        <div className="p-4 space-y-0.5">
          <p className="text-[11px] text-muted-foreground">Skor Medok</p>
          <p className="font-mono text-xl font-bold tabular-nums">
            {Math.round(member.javaneseRate)}
          </p>
          <p className="text-[11px] text-muted-foreground">
            Misuh: {Math.round(member.profanityRate)}/1k
          </p>
        </div>
      </div>

      {/* Section 1: DNA Percentile Radar + Portrait */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card className="lg:col-span-6">
          <CardHeader className="border-b border-border pb-4">
            <CardTitle className="text-base font-bold">
              1. Skor DNA Karakter (Persentil 0-100 vs 25 Anggota)
            </CardTitle>
            <CardDescription>
              Posisi relatifmu dibandingkan seluruh anggota manusia di 6 dimensi perilaku utama.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-4 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-7">
              <ChartContainer config={dnaConfig} className="h-[260px] w-full aspect-auto">
                <RadarChart
                  data={member.dnaSeries}
                  cx="50%"
                  cy="50%"
                  outerRadius="58%"
                  margin={{ top: 10, right: 28, bottom: 10, left: 28 }}
                >
                  <PolarGrid stroke="var(--border)" />
                  <PolarAngleAxis
                    dataKey="dimension"
                    tick={{ fill: "var(--foreground)", fontSize: 10.5 }}
                  />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Radar
                    name={member.shortName}
                    dataKey="score"
                    stroke="var(--chart-1)"
                    fill="var(--chart-1)"
                    fillOpacity={0.28}
                    strokeWidth={2.2}
                  />
                </RadarChart>
              </ChartContainer>
            </div>
            <div className="sm:col-span-5 space-y-3">
              {member.dnaSeries.map((dim) => (
                <div key={dim.dimension} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-foreground">{dim.dimension}</span>
                    <span className="font-mono font-semibold text-primary tabular-nums">
                      {dim.score}/100
                    </span>
                  </div>
                  <Progress value={dim.score} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-6 flex flex-col justify-between">
          <CardHeader className="border-b border-border pb-4">
            <CardTitle className="text-base font-bold">
              2. Siapa Kamu Sebenarnya di Perserikatan Ambassing
            </CardTitle>
            <CardDescription>
              Potret kualitatif personal berdasarkan rekam jejak obrolan 2024 sampai 2026.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-5 space-y-5 flex-1 flex flex-col justify-between">
            <p className="text-sm text-foreground leading-relaxed">
              {member.dossier.personalPortrait}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-4 border-t border-border text-xs">
              <div className="rounded-sm bg-muted/55 p-2.5">
                <p className="text-[11px] text-muted-foreground">Starter Obrolan</p>
                <p className="font-mono font-semibold tabular-nums">
                  {member.starters}x ({member.starterRate}/1k)
                </p>
              </div>
              <div className="rounded-sm bg-muted/55 p-2.5">
                <p className="text-[11px] text-muted-foreground">Chat Killer</p>
                <p className="font-mono font-semibold tabular-nums">
                  {member.killers}x ({member.killerRate}/1k)
                </p>
              </div>
              <div className="rounded-sm bg-muted/55 p-2.5">
                <p className="text-[11px] text-muted-foreground">Median Balas</p>
                <p className="font-mono font-semibold tabular-nums">
                  {member.medianReplySec} detik
                </p>
              </div>
              <div className="rounded-sm bg-muted/55 p-2.5">
                <p className="text-[11px] text-muted-foreground">Panggil Meta AI</p>
                <p className="font-mono font-semibold tabular-nums">{member.metaAiCalls}x</p>
              </div>
              <div className="rounded-sm bg-muted/55 p-2.5 sm:col-span-2">
                <p className="text-[11px] text-muted-foreground">Admin Log</p>
                <p className="font-mono font-semibold tabular-nums">
                  {member.admin.kicks} kick / {member.admin.pins} pin / {member.admin.was_kicked}x di-kick
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Section 3: 3 Interactive Recharts Personal Dashboards */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <Card className="xl:col-span-5">
          <CardHeader className="border-b border-border pb-4">
            <CardTitle className="text-base font-bold">
              3A. Ritme Jam Aktif (Kamu vs Grup)
            </CardTitle>
            <CardDescription>
              Pagi {member.morningPct}% | Siang {member.afternoonPct}% | Malam {member.eveningPct}% | Dini Hari {member.nightPct}%
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            <ChartContainer config={circadianConfig} className="h-[250px] w-full aspect-auto">
              <AreaChart
                data={member.hourlySeries}
                margin={{ top: 8, right: 8, left: -10, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="hourShort"
                  tickLine={false}
                  axisLine={false}
                  interval={3}
                  tickFormatter={(v) => `${v}h`}
                />
                <YAxis tickLine={false} axisLine={false} tickFormatter={(v) => `${v}%`} />
                <ChartTooltip
                  content={
                    <ChartTooltipContent labelFormatter={(l) => `Pukul ${l}.00 WIB`} />
                  }
                />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Area
                  type="monotone"
                  dataKey="groupPct"
                  name="Rata-Rata Grup (%)"
                  stroke="var(--chart-2)"
                  fill="var(--chart-2)"
                  fillOpacity={0.1}
                  strokeDasharray="4 3"
                  strokeWidth={1.8}
                />
                <Area
                  type="monotone"
                  dataKey="memberPct"
                  name={`${member.shortName} (%)`}
                  stroke="var(--chart-1)"
                  fill="var(--chart-1)"
                  fillOpacity={0.22}
                  strokeWidth={2.4}
                />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="xl:col-span-3">
          <CardHeader className="border-b border-border pb-4">
            <CardTitle className="text-base font-bold">3B. Tren Volume Kuartal</CardTitle>
            <CardDescription className="font-mono text-[11px] tabular-nums">
              &apos;24: {formatIdNumber(member.years["2024"])} | &apos;25:{" "}
              {formatIdNumber(member.years["2025"])} | &apos;26:{" "}
              {formatIdNumber(member.years["2026"])}
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            <ChartContainer config={quarterConfig} className="h-[250px] w-full aspect-auto">
              <BarChart
                data={member.quarterlySeries}
                margin={{ top: 8, right: 6, left: -12, bottom: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="quarter"
                  tickLine={false}
                  axisLine={false}
                  interval={0}
                  angle={-35}
                  textAnchor="end"
                  tick={{ fontSize: 10 }}
                />
                <YAxis tickLine={false} axisLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="count" name="Pesan" fill="var(--chart-2)" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="xl:col-span-4">
          <CardHeader className="border-b border-border pb-4">
            <CardTitle className="text-base font-bold">
              3C. Top 8 Topik Dominanmu (/1k)
            </CardTitle>
            <CardDescription>
              Kecenderungan tema obrolan yang paling sering kamu bahas.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            <ChartContainer config={topicConfig} className="h-[250px] w-full aspect-auto">
              <BarChart
                data={top8Topics}
                layout="vertical"
                margin={{ top: 2, right: 14, left: 4, bottom: 2 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" tickLine={false} axisLine={false} />
                <YAxis
                  dataKey="topic"
                  type="category"
                  width={120}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 10.5 }}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar
                  dataKey="rate"
                  name="Per 1.000 Pesan"
                  fill="var(--chart-3)"
                  radius={[0, 3, 3, 0]}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Section 4 & 5: Personal Word Cloud + Top 5 Besties & Crush */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card className="lg:col-span-6">
          <CardHeader className="border-b border-border pb-4 flex flex-row items-center justify-between gap-2">
            <div>
              <CardTitle className="text-base font-bold">
                4. Word Cloud &amp; Kosakata Paling Khasmu
              </CardTitle>
              <CardDescription>
                Gabungan frekuensi dan z-score kata yang membedakanmu dari anggota lain.
              </CardDescription>
            </div>
            <div className="inline-flex rounded-md border border-border p-0.5 bg-muted/40 shrink-0">
              <Button
                size="xs"
                variant={wcView === "interactive" ? "default" : "ghost"}
                onClick={() => setWcView("interactive")}
              >
                Interaktif
              </Button>
              <Button
                size="xs"
                variant={wcView === "spiral" ? "default" : "ghost"}
                onClick={() => setWcView("spiral")}
              >
                Spiral PNG
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-4 space-y-4">
            {wcView === "interactive" ? (
              <div className="space-y-3">
                <div className="rounded-md border border-border bg-muted/25 p-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 min-h-[210px]">
                  {cloudWords.map((w) => {
                    const fs = Math.round(12 + Math.pow(w.norm, 0.7) * 22);
                    const col = CLOUD_COLORS[w.rank % CLOUD_COLORS.length];
                    return (
                      <button
                        key={w.word}
                        type="button"
                        onClick={() =>
                          setPickedWord({ word: w.word, weight: w.weight, rank: w.rank })
                        }
                        className={`font-heading leading-none hover:scale-110 transition-transform rounded-xs px-1 py-0.5 ${
                          pickedWord?.word === w.word ? "ring-2 ring-primary bg-primary/10" : ""
                        }`}
                        style={{
                          fontSize: `${fs}px`,
                          fontWeight: w.rank <= 8 ? 800 : 600,
                          color: col,
                        }}
                      >
                        {w.word}
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs text-muted-foreground">
                  {pickedWord ? (
                    <>
                      Kata <strong className="font-mono text-primary">{pickedWord.word}</strong>{" "}
                      berada di peringkat #{pickedWord.rank} bobot kekhasan kosakatamu (skor{" "}
                      {pickedWord.weight}).
                    </>
                  ) : (
                    "Klik kata apa pun untuk memeriksa peringkat kekhasannya di kamus pribadimu."
                  )}
                </p>
              </div>
            ) : (
              <div className="rounded-md border border-border overflow-hidden bg-[#FDFCF9] p-2">
                <img
                  src={member.wordcloudImg}
                  alt={`Word Cloud Pribadi ${member.name}`}
                  width={900}
                  height={560}
                  className="w-full h-auto rounded-sm"
                />
              </div>
            )}

            <div className="space-y-2 pt-2 border-t border-border">
              <p className="text-xs font-semibold text-foreground">
                Kata Paling Membedakanmu (Z-Score):
              </p>
              <div className="flex flex-wrap gap-1.5">
                {member.distinctiveWords.slice(0, 10).map((dw) => (
                  <span
                    key={dw.word}
                    className="inline-flex items-center gap-1 rounded-sm bg-muted px-2 py-0.5 font-mono text-[11px] text-foreground"
                  >
                    {dw.word}
                    <span className="text-muted-foreground">({dw.count})</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="text-xs text-muted-foreground pt-1">
              <strong className="text-foreground">Emoji Andalan: </strong>
              {member.topEmojis.length > 0 ? (
                <span className="inline-flex flex-wrap gap-3 ml-1">
                  {member.topEmojis.slice(0, 5).map((em) => (
                    <span key={em.emoji} className="font-mono text-foreground">
                      {em.emoji} ({em.count}x)
                    </span>
                  ))}
                </span>
              ) : (
                <span className="italic">Hampir tanpa emoji (tim teks polos)</span>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="lg:col-span-6 space-y-6 flex flex-col justify-between">
          <Card>
            <CardHeader className="border-b border-border pb-4">
              <CardTitle className="text-base font-bold">
                5. Lingkaran Pertemanan Terdekatmu (Top 5 Bestie)
              </CardTitle>
              <CardDescription>
                Klik nama bestie mana pun untuk langsung melompat ke rapor personalnya.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-4 space-y-3.5">
              {member.topBesties.map((b, idx) => (
                <div key={b.name} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    {b.slug ? (
                      <Link
                        href={`/rapor/${b.slug}`}
                        className="font-semibold text-foreground hover:text-primary hover:underline"
                      >
                        #{idx + 1} {b.name}
                      </Link>
                    ) : (
                      <span className="font-semibold">
                        #{idx + 1} {b.name}
                      </span>
                    )}
                    <span className="font-mono text-muted-foreground tabular-nums">
                      {formatIdNumber(b.count)} ({b.pctOfUser}%)
                    </span>
                  </div>
                  <Progress value={Math.round((b.count / maxBestieCount) * 100)} className="h-2" />
                </div>
              ))}

              <div className="pt-3 border-t border-border text-xs text-muted-foreground space-y-1">
                <p>
                  <strong className="text-foreground">Radar @Mention:</strong> Kamu di-mention{" "}
                  <strong className="font-mono text-foreground">{member.mentionsRecv}x</strong> dan
                  nge-mention orang{" "}
                  <strong className="font-mono text-foreground">{member.mentionsSent}x</strong>.
                </p>
                {member.topMentionsSent.length > 0 ? (
                  <p>
                    <strong className="text-foreground">Paling sering kamu tag:</strong>{" "}
                    {member.topMentionsSent
                      .slice(0, 3)
                      .map((t) => `${t.name} (${t.count}x)`)
                      .join(", ")}
                  </p>
                ) : null}
              </div>
            </CardContent>
          </Card>

          {/* Section 6: Catatan Khusus Asmara & Crush */}
          <div className="rounded-md border border-primary/35 bg-accent/45 p-5 space-y-2 flex-1">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold text-primary">
              <HeartHalfIcon className="size-4" aria-hidden="true" />
              6. CATATAN KHUSUS: ASMARA &amp; CRUSH
            </div>
            <p className="text-sm text-foreground leading-relaxed">{member.dossier.crushNote}</p>
          </div>
        </div>
      </div>

      {/* Section 7: Authentic Chat Quotes */}
      <Card>
        <CardHeader className="border-b border-border pb-4 flex flex-row items-center gap-2">
          <QuotesIcon className="size-5 text-primary" aria-hidden="true" />
          <CardTitle className="text-base font-bold">
            7. Barang Bukti Kutipan Ikonikmu di Arsip Chat
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          {member.dossier.quotes.map((q, idx) => (
            <blockquote
              key={`${q.date}-${idx}`}
              className="rounded-sm border-l-2 border-primary bg-muted/45 px-4 py-3 space-y-1"
            >
              <p className="font-mono text-[11px] font-semibold text-primary">{q.date}</p>
              <p className="text-xs sm:text-sm text-foreground leading-relaxed">
                &ldquo;{q.text}&rdquo;
              </p>
            </blockquote>
          ))}
        </CardContent>
      </Card>

      {/* Section 8 & 9: Roasting vs Constructive Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-md border border-destructive/35 bg-destructive/5 p-6 space-y-4">
          <div className="flex items-center gap-2">
            <FlameIcon className="size-5 text-destructive" aria-hidden="true" />
            <h2 className="font-heading text-lg font-bold text-foreground">
              8. Roasting &amp; Kritik Tajam Berbasis Data
            </h2>
          </div>
          <ul className="space-y-3 text-sm text-foreground leading-relaxed list-disc pl-5">
            {member.dossier.roasts.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-md border border-[var(--chart-3)]/40 bg-[var(--chart-3)]/5 p-6 space-y-4">
          <div className="flex items-center gap-2">
            <CompassIcon
              className="size-5"
              style={{ color: "var(--chart-3)" }}
              aria-hidden="true"
            />
            <h2 className="font-heading text-lg font-bold text-foreground">
              9. Saran &amp; Rekomendasi Konkret Buat Kamu
            </h2>
          </div>
          <ul className="space-y-3 text-sm text-foreground leading-relaxed list-disc pl-5">
            {member.dossier.recs.map((rec, i) => (
              <li key={i}>{rec}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Prev / Next Member Footer Navigation */}
      <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {prevMember ? (
          <Link
            href={`/rapor/${prevMember.slug}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-card px-4 py-2 text-sm font-medium hover:bg-muted transition-colors"
          >
            <ArrowLeftIcon className="size-4 text-primary" aria-hidden="true" />
            <span>
              <span className="font-mono text-xs text-muted-foreground mr-1.5">
                #{String(prevMember.rank).padStart(2, "0")}
              </span>
              {prevMember.name}
            </span>
          </Link>
        ) : (
          <Link
            href="/rapor"
            className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-card px-4 py-2 text-sm font-medium hover:bg-muted transition-colors"
          >
            <ArrowLeftIcon className="size-4 text-primary" aria-hidden="true" />
            Semua 25 Rapor Personal
          </Link>
        )}

        {nextMember ? (
          <Link
            href={`/rapor/${nextMember.slug}`}
            className="inline-flex min-h-11 items-center justify-end gap-2 rounded-md border border-border bg-card px-4 py-2 text-sm font-medium hover:bg-muted transition-colors"
          >
            <span>
              <span className="font-mono text-xs text-muted-foreground mr-1.5">
                #{String(nextMember.rank).padStart(2, "0")}
              </span>
              {nextMember.name}
            </span>
            <ArrowRightIcon className="size-4 text-primary" aria-hidden="true" />
          </Link>
        ) : (
          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-end gap-2 rounded-md border border-border bg-card px-4 py-2 text-sm font-medium hover:bg-muted transition-colors"
          >
            Kembali ke Laporan Utama
            <ArrowRightIcon className="size-4 text-primary" aria-hidden="true" />
          </Link>
        )}
      </div>
    </div>
  );
}
