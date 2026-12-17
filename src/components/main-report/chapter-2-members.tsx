"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ReferenceLine,
  Scatter,
  ScatterChart,
  XAxis,
  YAxis,
  ZAxis,
} from "recharts";
import {
  MagnifyingGlassIcon,
  ArrowsDownUpIcon,
  ArrowSquareOutIcon,
  FunnelSimpleIcon,
} from "@phosphor-icons/react";
import { reportData, formatIdNumber, type MemberProfile } from "@/lib/report-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ChartContainer,
  ChartTooltip,
  type ChartConfig,
} from "@/components/ui/chart";

type SortKey =
  | "rank"
  | "total"
  | "avgWords"
  | "mediaPct"
  | "deletedPct"
  | "nightPct"
  | "javaneseRate"
  | "profanityRate";

const volumeConfig: ChartConfig = {
  y2024: { label: "2024", color: "var(--chart-2)" },
  y2025: { label: "2025", color: "var(--chart-4)" },
  y2026: { label: "2026", color: "var(--chart-1)" },
};

const scatterConfig: ChartConfig = {
  circle1: { label: "Circle 1 (Gamer/XII-5)", color: "var(--chart-1)" },
  circle2: { label: "Circle 2 (Gym/XII-6/Kampus)", color: "var(--chart-2)" },
};

export function Chapter2Members() {
  const router = useRouter();
  const [quadrant, setQuadrant] = React.useState<"lang" | "habit">("lang");
  const [search, setSearch] = React.useState("");
  const [circleFilter, setCircleFilter] = React.useState<"all" | "0" | "1">("all");
  const [sortKey, setSortKey] = React.useState<SortKey>("rank");
  const [sortAsc, setSortAsc] = React.useState(true);

  const stackedData = React.useMemo(
    () =>
      reportData.members.map((m) => ({
        name: m.shortName,
        slug: m.slug,
        y2024: m.years["2024"],
        y2025: m.years["2025"],
        y2026: m.years["2026"],
        total: m.total,
      })),
    []
  );

  const top18Scatter = React.useMemo(
    () =>
      reportData.members.slice(0, 18).map((m) => ({
        name: m.name,
        shortName: m.shortName,
        slug: m.slug,
        total: m.total,
        communityId: m.communityId,
        javaneseRate: m.javaneseRate,
        profanityRate: m.profanityRate,
        nightPct: m.nightPct,
        mediaPct: m.mediaPct,
        deletedPct: m.deletedPct,
      })),
    []
  );

  const filteredMembers = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = reportData.members.filter((m) => {
      if (circleFilter !== "all" && String(m.communityId) !== circleFilter) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.dossier.archetype.toLowerCase().includes(q) ||
        m.dossier.kampus2026.toLowerCase().includes(q) ||
        m.dossier.peminatanSma.toLowerCase().includes(q)
      );
    });
    return [...list].sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      return sortAsc ? av - bv : bv - av;
    });
  }, [search, circleFilter, sortKey, sortAsc]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(key);
      setSortAsc(key === "rank");
    }
  };

  return (
    <section id="bab-2" className="scroll-mt-32 py-14 space-y-10">
      {/* Chapter Header */}
      <div className="border-t-2 border-foreground pt-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-baseline">
        <div className="lg:col-span-2">
          <span className="font-mono text-4xl sm:text-5xl font-semibold text-primary tabular-nums">
            02
          </span>
        </div>
        <div className="lg:col-span-10 space-y-2">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight">
            Analisis Sifat &amp; Statistik 25 Anggota
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-3xl leading-relaxed">
            Bedah kuantitatif (volume lintas tahun, kuadran bahasa dan kebiasaan chat) serta matriks statistik seluruh 25 anggota manusia, lengkap dengan profil Bot AI dan Cameo. Klik nama anggota mana pun untuk membaca Rapor Personal lengkapnya.
          </p>
        </div>
      </div>

      {/* Stacked Volume Chart + Quadrant Scatter */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <Card className="xl:col-span-7">
          <CardHeader className="border-b border-border pb-4">
            <CardTitle className="text-base font-bold">
              2.1 Peringkat Volume 25 Anggota per Tahun (2024, 2025, 2026)
            </CardTitle>
            <CardDescription>
              Estafet traffic terlihat jelas: Risky &amp; Rangga kuat di 2024-2025, sementara Nopal, Kemal, Udin, Jesen, Kevan, dan Dannies naik di 2026. Klik batang untuk membuka rapor.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            <ChartContainer config={volumeConfig} className="h-[580px] w-full aspect-auto">
              <BarChart
                data={stackedData}
                layout="vertical"
                margin={{ top: 4, right: 16, left: 6, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis
                  type="number"
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => (v >= 1000 ? `${v / 1000}k` : `${v}`)}
                />
                <YAxis
                  dataKey="name"
                  type="category"
                  width={76}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 11 }}
                />
                <ChartTooltip
                  content={({ active, payload }) => {
                    if (!active || !payload?.length) return null;
                    const row = payload[0].payload as (typeof stackedData)[number];
                    return (
                      <div className="rounded-md border border-border bg-popover p-2.5 text-xs shadow-sm space-y-1">
                        <p className="font-semibold text-foreground">{row.name}</p>
                        <p className="font-mono tabular-nums text-muted-foreground">
                          Total: <b className="text-foreground">{formatIdNumber(row.total)}</b>
                        </p>
                        <div className="flex gap-3 font-mono text-[11px] tabular-nums">
                          <span>&apos;24: {formatIdNumber(row.y2024)}</span>
                          <span>&apos;25: {formatIdNumber(row.y2025)}</span>
                          <span>&apos;26: {formatIdNumber(row.y2026)}</span>
                        </div>
                      </div>
                    );
                  }}
                />
                <Legend verticalAlign="top" wrapperStyle={{ fontSize: 12, paddingBottom: 8 }} />
                <Bar
                  dataKey="y2024"
                  name="2024"
                  stackId="a"
                  fill="var(--chart-2)"
                  className="cursor-pointer"
                  onClick={(d) => {
                    const slug = (d?.payload as { slug?: string } | undefined)?.slug;
                    if (slug) router.push(`/rapor/${slug}`);
                  }}
                />
                <Bar
                  dataKey="y2025"
                  name="2025"
                  stackId="a"
                  fill="var(--chart-4)"
                  className="cursor-pointer"
                  onClick={(d) => {
                    const slug = (d?.payload as { slug?: string } | undefined)?.slug;
                    if (slug) router.push(`/rapor/${slug}`);
                  }}
                />
                <Bar
                  dataKey="y2026"
                  name="2026"
                  stackId="a"
                  fill="var(--chart-1)"
                  radius={[0, 3, 3, 0]}
                  className="cursor-pointer"
                  onClick={(d) => {
                    const slug = (d?.payload as { slug?: string } | undefined)?.slug;
                    if (slug) router.push(`/rapor/${slug}`);
                  }}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="xl:col-span-5 flex flex-col">
          <CardHeader className="border-b border-border pb-4 space-y-3">
            <div>
              <CardTitle className="text-base font-bold">
                2.2 Kuadran Gaya Bahasa &amp; Kebiasaan (Top 18)
              </CardTitle>
              <CardDescription>
                Ukuran titik menunjukkan volume pesan; warna membedakan Circle 1 (vermilion) dan Circle 2 (biru).
              </CardDescription>
            </div>
            <Tabs
              value={quadrant}
              onValueChange={(v) => {
                if (v === "lang" || v === "habit") setQuadrant(v);
              }}
            >
              <TabsList className="w-full">
                <TabsTrigger value="lang" className="flex-1">
                  Medok vs Misuh
                </TabsTrigger>
                <TabsTrigger value="habit" className="flex-1">
                  Begadang vs Media
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>
          <CardContent className="pt-4 flex-1 flex flex-col justify-between gap-4">
            <ChartContainer config={scatterConfig} className="h-[370px] w-full aspect-auto">
              <ScatterChart margin={{ top: 16, right: 16, left: 0, bottom: 16 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  type="number"
                  dataKey={quadrant === "lang" ? "javaneseRate" : "nightPct"}
                  name={quadrant === "lang" ? "Medok Jawa (/1k)" : "Kalong 00-04 (%)"}
                  tickLine={false}
                  axisLine={false}
                  unit={quadrant === "lang" ? "" : "%"}
                />
                <YAxis
                  type="number"
                  dataKey={quadrant === "lang" ? "profanityRate" : "mediaPct"}
                  name={quadrant === "lang" ? "Umpatan (/1k)" : "Media/Stiker (%)"}
                  tickLine={false}
                  axisLine={false}
                  width={42}
                  unit={quadrant === "lang" ? "" : "%"}
                />
                <ZAxis type="number" dataKey="total" range={[70, 420]} />
                <ReferenceLine
                  x={quadrant === "lang" ? 305 : 3.8}
                  stroke="var(--muted-foreground)"
                  strokeDasharray="3 3"
                />
                <ReferenceLine
                  y={quadrant === "lang" ? 14 : 14.5}
                  stroke="var(--muted-foreground)"
                  strokeDasharray="3 3"
                />
                <ChartTooltip
                  cursor={{ strokeDasharray: "3 3" }}
                  content={({ active, payload }) => {
                    if (!active || !payload?.length) return null;
                    const p = payload[0].payload as (typeof top18Scatter)[number];
                    return (
                      <div className="rounded-md border border-border bg-popover p-2.5 text-xs shadow-sm space-y-1">
                        <p className="font-semibold text-foreground">{p.name}</p>
                        <p className="font-mono text-[11px] text-muted-foreground tabular-nums">
                          {quadrant === "lang"
                            ? `Medok: ${p.javaneseRate}/1k | Misuh: ${p.profanityRate}/1k`
                            : `Kalong: ${p.nightPct}% | Media: ${p.mediaPct}% | Hapus: ${p.deletedPct}%`}
                        </p>
                        <p className="text-[11px] text-primary">Klik titik untuk buka rapor</p>
                      </div>
                    );
                  }}
                />
                <Scatter
                  data={top18Scatter}
                  className="cursor-pointer"
                  onClick={(node) => {
                    const slug = (node?.payload as { slug?: string } | undefined)?.slug;
                    if (slug) router.push(`/rapor/${slug}`);
                  }}
                >
                  {top18Scatter.map((entry) => (
                    <Cell
                      key={entry.slug}
                      fill={entry.communityId === 0 ? "var(--chart-1)" : "var(--chart-2)"}
                      fillOpacity={0.85}
                    />
                  ))}
                </Scatter>
              </ScatterChart>
            </ChartContainer>

            <div className="rounded-sm bg-muted/60 p-3.5 text-xs text-muted-foreground space-y-1.5">
              <div className="flex flex-wrap items-center gap-4 font-medium text-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2.5 rounded-xs bg-[var(--chart-1)]" />
                  Circle 1 (Gamer &amp; XII-5)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2.5 rounded-xs bg-[var(--chart-2)]" />
                  Circle 2 (Gym, XII-6 &amp; Kampus)
                </span>
              </div>
              <p className="leading-relaxed">
                {quadrant === "lang"
                  ? "Rangga (39,6/1k) dan Rasya (33/1k) paling tajam umpatannya; Dannies (406/1k) merajai skor medok Jawa, sedangkan Salman dan Risky paling halus."
                  : "Kevan (29,9%) dan Salman (26%) paling sering kirim stiker/media; Abyan (7,9%) dan Nopal (6,6%) paling kalong; Risky (18%) rekor tukang hapus pesan."}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 2.3 Full Sortable & Filterable 25-Member Matrix */}
      <Card>
        <CardHeader className="border-b border-border pb-4 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div>
              <CardTitle className="text-base font-bold">
                2.3 Matriks Statistik Lengkap 25 Anggota
              </CardTitle>
              <CardDescription>
                Klik kepala kolom untuk mengurutkan peringkat, atau klik nama anggota untuk membuka Rapor Personal interaktifnya.
              </CardDescription>
            </div>
            <Link
              href="/rapor"
              className="inline-flex h-8 items-center gap-1.5 rounded-md bg-primary px-3.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition-colors self-start md:self-auto"
            >
              Lihat Direktori 25 Rapor
              <ArrowSquareOutIcon className="size-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1 max-w-md">
              <label htmlFor="bab2-member-search" className="sr-only">
                Cari nama anggota, arketipe, atau kampus
              </label>
              <MagnifyingGlassIcon
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                id="bab2-member-search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari nama, arketipe, peminatan SMA, atau kampus..."
                className="pl-9 h-9"
              />
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              <FunnelSimpleIcon className="size-4 text-muted-foreground mr-1" aria-hidden="true" />
              {[
                { key: "all" as const, label: "Semua (25)" },
                { key: "0" as const, label: "Circle 1 (9)" },
                { key: "1" as const, label: "Circle 2 (16)" },
              ].map((opt) => (
                <Button
                  key={opt.key}
                  size="sm"
                  variant={circleFilter === opt.key ? "default" : "outline"}
                  onClick={() => setCircleFilter(opt.key)}
                >
                  {opt.label}
                </Button>
              ))}
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0 overflow-x-auto">
          {filteredMembers.length === 0 ? (
            <div className="py-12 px-6 text-center space-y-3">
              <p className="text-sm font-semibold text-foreground">
                Tidak ada anggota yang cocok dengan pencarian &ldquo;{search}&rdquo;.
              </p>
              <p className="text-xs text-muted-foreground">
                Coba hapus kata kunci atau kembalikan filter circle ke Semua.
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearch("");
                  setCircleFilter("all");
                }}
              >
                Reset Filter
              </Button>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">
                    <button
                      type="button"
                      onClick={() => handleSort("rank")}
                      className="inline-flex items-center gap-1 font-semibold hover:text-primary"
                    >
                      #
                      <ArrowsDownUpIcon className="size-3" aria-hidden="true" />
                    </button>
                  </TableHead>
                  <TableHead className="min-w-[170px]">Anggota &amp; Arketipe</TableHead>
                  <TableHead className="text-right">
                    <button
                      type="button"
                      onClick={() => handleSort("total")}
                      className="inline-flex items-center gap-1 font-semibold hover:text-primary ml-auto"
                    >
                      Total
                      <ArrowsDownUpIcon className="size-3" aria-hidden="true" />
                    </button>
                  </TableHead>
                  <TableHead className="text-right">
                    <button
                      type="button"
                      onClick={() => handleSort("avgWords")}
                      className="inline-flex items-center gap-1 font-semibold hover:text-primary ml-auto"
                    >
                      Kata
                      <ArrowsDownUpIcon className="size-3" aria-hidden="true" />
                    </button>
                  </TableHead>
                  <TableHead className="text-right">
                    <button
                      type="button"
                      onClick={() => handleSort("mediaPct")}
                      className="inline-flex items-center gap-1 font-semibold hover:text-primary ml-auto"
                    >
                      Media%
                      <ArrowsDownUpIcon className="size-3" aria-hidden="true" />
                    </button>
                  </TableHead>
                  <TableHead className="text-right">
                    <button
                      type="button"
                      onClick={() => handleSort("deletedPct")}
                      className="inline-flex items-center gap-1 font-semibold hover:text-primary ml-auto"
                    >
                      Hapus%
                      <ArrowsDownUpIcon className="size-3" aria-hidden="true" />
                    </button>
                  </TableHead>
                  <TableHead className="text-right">
                    <button
                      type="button"
                      onClick={() => handleSort("nightPct")}
                      className="inline-flex items-center gap-1 font-semibold hover:text-primary ml-auto"
                    >
                      Kalong%
                      <ArrowsDownUpIcon className="size-3" aria-hidden="true" />
                    </button>
                  </TableHead>
                  <TableHead className="text-right">
                    <button
                      type="button"
                      onClick={() => handleSort("javaneseRate")}
                      className="inline-flex items-center gap-1 font-semibold hover:text-primary ml-auto"
                    >
                      Medok
                      <ArrowsDownUpIcon className="size-3" aria-hidden="true" />
                    </button>
                  </TableHead>
                  <TableHead className="text-right">
                    <button
                      type="button"
                      onClick={() => handleSort("profanityRate")}
                      className="inline-flex items-center gap-1 font-semibold hover:text-primary ml-auto"
                    >
                      Misuh
                      <ArrowsDownUpIcon className="size-3" aria-hidden="true" />
                    </button>
                  </TableHead>
                  <TableHead className="text-right">Rapor</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredMembers.map((m: MemberProfile) => (
                  <TableRow key={m.slug} className="hover:bg-muted/40">
                    <TableCell className="font-mono text-xs font-semibold tabular-nums text-muted-foreground">
                      {String(m.rank).padStart(2, "0")}
                    </TableCell>
                    <TableCell>
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <Link
                            href={`/rapor/${m.slug}`}
                            className="font-semibold text-foreground hover:text-primary hover:underline"
                          >
                            {m.name}
                          </Link>
                          <Badge variant="outline" className="text-[10px] font-mono">
                            {m.campusGroup}
                          </Badge>
                        </div>
                        <p className="text-[11px] text-muted-foreground line-clamp-1">
                          {m.dossier.archetype}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell className="text-right font-mono font-semibold tabular-nums">
                      {formatIdNumber(m.total)}
                    </TableCell>
                    <TableCell className="text-right font-mono text-xs tabular-nums">
                      {m.avgWords}
                    </TableCell>
                    <TableCell className="text-right font-mono text-xs tabular-nums">
                      {m.mediaPct}%
                    </TableCell>
                    <TableCell
                      className={`text-right font-mono text-xs tabular-nums ${
                        m.deletedPct >= 5 ? "text-destructive font-semibold" : ""
                      }`}
                    >
                      {m.deletedPct}%
                    </TableCell>
                    <TableCell
                      className={`text-right font-mono text-xs tabular-nums ${
                        m.nightPct >= 6 ? "text-primary font-semibold" : ""
                      }`}
                    >
                      {m.nightPct}%
                    </TableCell>
                    <TableCell className="text-right font-mono text-xs tabular-nums">
                      {Math.round(m.javaneseRate)}
                    </TableCell>
                    <TableCell
                      className={`text-right font-mono text-xs tabular-nums ${
                        m.profanityRate >= 28 ? "text-destructive font-semibold" : ""
                      }`}
                    >
                      {Math.round(m.profanityRate)}
                    </TableCell>
                    <TableCell className="text-right">
                      <Link
                        href={`/rapor/${m.slug}`}
                        className="inline-flex items-center gap-1 rounded-sm border border-border px-2.5 py-1 text-xs font-medium hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"
                      >
                        Buka
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* 2.4 Bot AI & Cameo Kehormatan */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-md border border-border bg-card p-6 space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="font-heading text-base font-bold">
              Ekosistem Bot: Meta AI (666) &amp; SawitAI (167)
            </h3>
            <Badge variant="secondary" className="font-mono">
              833 pesan bot
            </Badge>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            <strong className="text-foreground">Meta AI</strong> mencetak tepat{" "}
            <strong className="text-foreground">666 pesan</strong> (rata-rata 68,3 kata/pesan, 17,7% dihapus), paling sering dipanggil Risky (122x), Abyan (71x), dan Nopal (67x) untuk bikin fanfic Eleanor vs KingZirruz, soal PAS, sampai dijebak menerjemahkan biner. Pada 5 Jan 2026,{" "}
            <strong className="text-foreground">SawitAI</strong> (bot RAG buatan Salman) masuk arena sebanyak 167 pesan untuk adu roast langsung melawan Meta AI.
          </p>
        </div>

        <div className="rounded-md border border-border bg-card p-6 space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="font-heading text-base font-bold">
              Cameo Spesial (&lt;100 Pesan)
            </h3>
            <Badge variant="secondary" className="font-mono">
              6 akun tamu
            </Badge>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            <strong className="text-foreground">Mugem</strong> (62 pesan, Mei-Sep &apos;26),{" "}
            <strong className="text-foreground">Brian</strong> (46 pesan, disebut punya pacar Sep &apos;25),{" "}
            <strong className="text-foreground">Anonim Alt &apos;24</strong> (33 pesan),{" "}
            <strong className="text-foreground">Wahyong</strong> (25 pesan dalam 1 hari, masuk langsung nanya &ldquo;Info loker&rdquo;),{" "}
            <strong className="text-foreground">BulletVortexzz</strong> (19 pesan, masuk tiba-tiba berbahasa Spanyol/Inggris), dan{" "}
            <strong className="text-foreground">Cameo Akademik &apos;26</strong> (15 pesan, bahas IELTS dan libur).
          </p>
        </div>
      </div>
    </section>
  );
}
