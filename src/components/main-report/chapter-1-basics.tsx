"use client";

import * as React from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  XAxis,
  YAxis,
} from "recharts";
import { reportData, formatIdNumber } from "@/lib/report-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

const hourlyConfig: ChartConfig = {
  y2024: { label: "2024 (Okt-Des)", color: "var(--chart-2)" },
  y2025: { label: "2025 (Penuh)", color: "var(--chart-4)" },
  y2026: { label: "2026 (Penuh)", color: "var(--chart-1)" },
  pct2024: { label: "2024 (%)", color: "var(--chart-2)" },
  pct2025: { label: "2025 (%)", color: "var(--chart-4)" },
  pct2026: { label: "2026 (%)", color: "var(--chart-1)" },
};

const topicConfig: ChartConfig = {
  rate: { label: "Per 1.000 Pesan", color: "var(--chart-2)" },
};

const nmfConfig: ChartConfig = {
  pct: { label: "Porsi Sesi (%)", color: "var(--chart-1)" },
};

const yearTopicConfig: ChartConfig = {
  y2024: { label: "2024", color: "var(--chart-2)" },
  y2025: { label: "2025", color: "var(--chart-4)" },
  y2026: { label: "2026", color: "var(--chart-1)" },
};

const wordKeyConfig: ChartConfig = {
  count: { label: "Frekuensi Kata", color: "var(--chart-3)" },
};

export function Chapter1Basics() {
  const [hourMode, setHourMode] = React.useState<"pct" | "raw">("pct");
  const [hoveredCell, setHoveredCell] = React.useState<{
    day: string;
    hour: number;
    value: number;
  } | null>(null);

  const maxHeat = React.useMemo(() => {
    let m = 1;
    reportData.weekdayHeatmap.forEach((row) => {
      row.hours.forEach((v) => {
        if (v > m) m = v;
      });
    });
    return m;
  }, []);

  const top8YearTopics = reportData.topicTrendByYear.slice(0, 8);
  const top18Words = reportData.words.overallTop.slice(0, 18);

  return (
    <section id="bab-1" className="scroll-mt-32 py-14 space-y-10">
      {/* Chapter Header */}
      <div className="border-t-2 border-foreground pt-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-baseline">
        <div className="lg:col-span-2">
          <span className="font-mono text-4xl sm:text-5xl font-semibold text-primary tabular-nums">
            01
          </span>
        </div>
        <div className="lg:col-span-10 space-y-2">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight">
            Analisis Dasar Grup Utuh
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-3xl leading-relaxed">
            Gambaran makro 187.735 pesan selama 797 hari kalender: jam aktif per tahun (2024 sampai 2026), heatmap 24x7, klasterisasi topik otomatis TF-IDF + NMF (2.555 sesi), pergeseran minat tahunan, serta kata kunci paling mewakili grup.
          </p>
        </div>
      </div>

      {/* 4 Macro Readouts (Plain architectural strip, not generic floating cards) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-border divide-y lg:divide-y-0 divide-x divide-border bg-card">
        <div className="p-5 space-y-1">
          <p className="text-xs font-medium text-muted-foreground">Pesan Manusia</p>
          <p className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-foreground">
            {formatIdNumber(reportData.meta.humanMessages)}
          </p>
          <p className="text-xs text-muted-foreground">+ 666 Meta AI &amp; 167 SawitAI</p>
        </div>
        <div className="p-5 space-y-1">
          <p className="text-xs font-medium text-muted-foreground">Media &amp; Stiker</p>
          <p className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-foreground">
            {reportData.meta.mediaPct}%
          </p>
          <p className="text-xs text-muted-foreground">Tertinggi: Kevan (29,9%)</p>
        </div>
        <div className="p-5 space-y-1">
          <p className="text-xs font-medium text-muted-foreground">Pesan Dihapus</p>
          <p className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-primary">
            {reportData.meta.deletedPct}%
          </p>
          <p className="text-xs text-muted-foreground">Didominasi Risky (3.735 chat)</p>
        </div>
        <div className="p-5 space-y-1">
          <p className="text-xs font-medium text-muted-foreground">Rekor 1 Hari</p>
          <p className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-foreground">
            1.565
          </p>
          <p className="text-xs text-muted-foreground">18 Maret 2025 (puncak mabar)</p>
        </div>
      </div>

      {/* 1.1 Jam Aktif per Tahun */}
      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-border pb-4">
          <div className="space-y-1">
            <CardTitle className="text-lg font-bold">
              1.1 Pola Jam Aktif Grup per Tahun (2024 vs 2025 vs 2026)
            </CardTitle>
            <CardDescription>
              Pada 2024 terjadi lonjakan tajam pukul 10.00-11.00 WIB (jam PAS), sedangkan 2025 dan 2026 berpindah ke prime time malam 18.00-22.00 WIB.
            </CardDescription>
          </div>
          <Tabs
            value={hourMode}
            onValueChange={(v) => {
              if (v === "pct" || v === "raw") setHourMode(v);
            }}
          >
            <TabsList>
              <TabsTrigger value="pct">Proporsi (%)</TabsTrigger>
              <TabsTrigger value="raw">Volume Pesan</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardHeader>
        <CardContent className="pt-5">
          <ChartContainer config={hourlyConfig} className="h-[320px] w-full aspect-auto">
            <AreaChart
              data={reportData.hourlyByYear}
              margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="hourShort"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(v) => `${v}h`}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                width={48}
                tickFormatter={(v) =>
                  hourMode === "pct" ? `${v}%` : v >= 1000 ? `${(v / 1000).toFixed(1)}k` : `${v}`
                }
              />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    labelFormatter={(lbl) => `Pukul ${lbl}.00 WIB`}
                  />
                }
              />
              <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
              <Area
                type="monotone"
                dataKey={hourMode === "pct" ? "pct2024" : "y2024"}
                name="2024 (Okt-Des)"
                stroke="var(--chart-2)"
                fill="var(--chart-2)"
                fillOpacity={0.14}
                strokeWidth={2.2}
              />
              <Area
                type="monotone"
                dataKey={hourMode === "pct" ? "pct2025" : "y2025"}
                name="2025 (Penuh)"
                stroke="var(--chart-4)"
                fill="var(--chart-4)"
                fillOpacity={0.12}
                strokeWidth={2.2}
              />
              <Area
                type="monotone"
                dataKey={hourMode === "pct" ? "pct2026" : "y2026"}
                name="2026 (Penuh)"
                stroke="var(--chart-1)"
                fill="var(--chart-1)"
                fillOpacity={0.18}
                strokeWidth={2.6}
              />
            </AreaChart>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* 1.2 Interactive 7x24 Heatmap */}
      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-border pb-4">
          <div className="space-y-1">
            <CardTitle className="text-lg font-bold">
              1.2 Peta Panas Mingguan (Hari vs Jam WIB)
            </CardTitle>
            <CardDescription>
              Arahkan kursor atau sentuh kotak jam untuk melihat volume pesan akurat pada kombinasi hari dan jam tersebut.
            </CardDescription>
          </div>
          <div className="font-mono text-xs px-3 py-1.5 rounded-sm bg-muted text-foreground tabular-nums min-w-[230px] text-center sm:text-right">
            {hoveredCell
              ? `${hoveredCell.day} ${String(hoveredCell.hour).padStart(2, "0")}.00 WIB: ${formatIdNumber(hoveredCell.value)} pesan`
              : "Sorot kotak untuk detail jam"}
          </div>
        </CardHeader>
        <CardContent className="pt-5 overflow-x-auto">
          <div className="min-w-[660px] space-y-1.5">
            <div className="grid grid-cols-[64px_repeat(24,minmax(0,1fr))] gap-1 text-[10px] font-mono text-muted-foreground text-center">
              <div />
              {Array.from({ length: 24 }, (_, h) => (
                <div key={h}>{String(h).padStart(2, "0")}</div>
              ))}
            </div>
            {reportData.weekdayHeatmap.map((row) => (
              <div
                key={row.day}
                className="grid grid-cols-[64px_repeat(24,minmax(0,1fr))] gap-1 items-center"
              >
                <div className="text-xs font-medium text-foreground pr-2">{row.dayShort}</div>
                {row.hours.map((val, h) => {
                  const ratio = val / maxHeat;
                  const opacity = Math.max(0.08, Math.min(1, ratio));
                  return (
                    <button
                      key={h}
                      type="button"
                      onMouseEnter={() => setHoveredCell({ day: row.day, hour: h, value: val })}
                      onFocus={() => setHoveredCell({ day: row.day, hour: h, value: val })}
                      aria-label={`${row.day} pukul ${String(h).padStart(2, "0")}.00 WIB: ${val} pesan`}
                      className="h-7 rounded-[3px] border border-border/40 transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-ring"
                      style={{
                        backgroundColor: `color-mix(in srgb, var(--primary) ${Math.round(
                          opacity * 95
                        )}%, var(--muted))`,
                      }}
                    />
                  );
                })}
              </div>
            ))}
            <div className="flex items-center justify-end gap-2 pt-2 text-[11px] text-muted-foreground">
              <span>Sepi</span>
              {[12, 32, 55, 78, 95].map((pct) => (
                <span
                  key={pct}
                  className="inline-block size-3.5 rounded-[2px] border border-border/50"
                  style={{
                    backgroundColor: `color-mix(in srgb, var(--primary) ${pct}%, var(--muted))`,
                  }}
                />
              ))}
              <span>Puncak ({formatIdNumber(maxHeat)})</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 1.3 Klasterisasi Topik NMF + 12 Domain */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="border-b border-border pb-4">
            <CardTitle className="text-base font-bold">
              12 Domain Topik Umum (per 1.000 Pesan)
            </CardTitle>
            <CardDescription>
              Intensitas kemunculan kamus topik sepanjang 2024 sampai 2026.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            <ChartContainer config={topicConfig} className="h-[340px] w-full aspect-auto">
              <BarChart
                data={reportData.overallTopics}
                layout="vertical"
                margin={{ top: 4, right: 20, left: 10, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" tickLine={false} axisLine={false} />
                <YAxis
                  dataKey="topic"
                  type="category"
                  width={136}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 11 }}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar
                  dataKey="rate"
                  name="Per 1.000 Pesan"
                  fill="var(--chart-2)"
                  radius={[0, 4, 4, 0]}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="border-b border-border pb-4">
            <CardTitle className="text-base font-bold">
              8 Klaster Topik Otomatis (TF-IDF + NMF)
            </CardTitle>
            <CardDescription>
              Proporsi dari 2.555 sesi percakapan (jendela 30 menit) yang ditemukan tanpa bias manual.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            <ChartContainer config={nmfConfig} className="h-[340px] w-full aspect-auto">
              <BarChart
                data={reportData.nmfClusters}
                layout="vertical"
                margin={{ top: 4, right: 20, left: 10, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis
                  type="number"
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `${v}%`}
                />
                <YAxis
                  dataKey="title"
                  type="category"
                  width={158}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 10.5 }}
                />
                <ChartTooltip
                  content={
                    <ChartTooltipContent
                      formatter={(val) => `${val}% dari total sesi`}
                    />
                  }
                />
                <Bar
                  dataKey="pct"
                  name="Porsi Sesi (%)"
                  fill="var(--chart-1)"
                  radius={[0, 4, 4, 0]}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* NMF Cluster Breakdown Table */}
      <Card>
        <CardHeader className="border-b border-border pb-4">
          <CardTitle className="text-base font-bold">
            Rincian Pergeseran 8 Klaster NMF (2024 vs 2025 vs 2026)
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="min-w-[210px]">Klaster Topik</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead className="text-right">&apos;24</TableHead>
                <TableHead className="text-right">&apos;25</TableHead>
                <TableHead className="text-right">&apos;26</TableHead>
                <TableHead className="min-w-[300px]">Kata Kunci &amp; Makna</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reportData.nmfClusters.map((cl) => (
                <TableRow key={cl.id}>
                  <TableCell className="font-semibold text-foreground align-top">
                    {cl.title}
                  </TableCell>
                  <TableCell className="text-right font-mono font-semibold tabular-nums align-top">
                    {cl.pct}%
                  </TableCell>
                  <TableCell className="text-right font-mono tabular-nums text-muted-foreground align-top">
                    {cl.y2024}%
                  </TableCell>
                  <TableCell className="text-right font-mono tabular-nums text-muted-foreground align-top">
                    {cl.y2025}%
                  </TableCell>
                  <TableCell className="text-right font-mono tabular-nums font-semibold text-primary align-top">
                    {cl.y2026}%
                  </TableCell>
                  <TableCell className="align-top space-y-1">
                    <p className="font-mono text-[11px] text-primary">
                      {cl.keywords.slice(0, 7).join(", ")}
                    </p>
                    <p className="text-xs text-muted-foreground leading-relaxed">{cl.desc}</p>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* 1.4 Year-over-Year Topic Shift + Top Word Keys */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card className="lg:col-span-7">
          <CardHeader className="border-b border-border pb-4">
            <CardTitle className="text-base font-bold">
              1.3 Pergeseran Topik Tahun per Tahun (2024, 2025, 2026)
            </CardTitle>
            <CardDescription>
              Gaming memuncak di 2025, sementara Sekolah &amp; Kuliah serta Olahraga &amp; Gym melonjak tajam pada 2026.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            <ChartContainer config={yearTopicConfig} className="h-[330px] w-full aspect-auto">
              <BarChart
                data={top8YearTopics}
                margin={{ top: 8, right: 12, left: 0, bottom: 38 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="topic"
                  tickLine={false}
                  axisLine={false}
                  interval={0}
                  angle={-24}
                  textAnchor="end"
                  tick={{ fontSize: 10.5 }}
                />
                <YAxis tickLine={false} axisLine={false} width={38} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Legend verticalAlign="top" wrapperStyle={{ fontSize: 12, paddingBottom: 8 }} />
                <Bar dataKey="y2024" name="2024" fill="var(--chart-2)" radius={[3, 3, 0, 0]} />
                <Bar dataKey="y2025" name="2025" fill="var(--chart-4)" radius={[3, 3, 0, 0]} />
                <Bar dataKey="y2026" name="2026" fill="var(--chart-1)" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-5">
          <CardHeader className="border-b border-border pb-4">
            <CardTitle className="text-base font-bold">
              Top 18 Word Key Grup Utuh
            </CardTitle>
            <CardDescription>
              Kata bermakna tersering setelah penyaringan kata sambung Jawa, Indonesia, dan Inggris.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            <ChartContainer config={wordKeyConfig} className="h-[330px] w-full aspect-auto">
              <BarChart
                data={top18Words}
                layout="vertical"
                margin={{ top: 2, right: 16, left: 6, bottom: 2 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" tickLine={false} axisLine={false} />
                <YAxis
                  dataKey="word"
                  type="category"
                  width={78}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 11 }}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar
                  dataKey="count"
                  name="Kemunculan"
                  fill="var(--chart-3)"
                  radius={[0, 3, 3, 0]}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Distinctive Word Keys per Year Ledger */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            year: "2024" as const,
            title: "Word Key Khas 2024",
            note: "Dominasi musim copy-paste soal PAS Des 2024 (Sejarah Belanda, Basa Jawa, Ekonomi) dan perang peta Call of War.",
          },
          {
            year: "2025" as const,
            title: "Word Key Khas 2025",
            note: "Tahun puncak Arena Breakout, Roblox, dan Gacha (peluru, senjata, akun, gacor, login) bersama ujian TKA.",
          },
          {
            year: "2026" as const,
            title: "Word Key Khas 2026",
            note: "Era pendewasaan: ledakan gym, UTBK, kuliah, praktikum (dasar teori, penyelesaian), dan umpatan khas bapuk.",
          },
        ].map((box) => (
          <div
            key={box.year}
            className="rounded-md border border-border bg-card p-5 space-y-2.5"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-sm font-bold">{box.title}</h3>
              <span className="font-mono text-xs text-primary font-semibold">{box.year}</span>
            </div>
            <p className="font-mono text-xs text-foreground leading-relaxed bg-muted/60 p-2.5 rounded-sm">
              {reportData.words.byYearDistinctive[box.year]
                .slice(0, 10)
                .map((w) => w.word)
                .join(", ")}
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed">{box.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
