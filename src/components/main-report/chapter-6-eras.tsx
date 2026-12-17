"use client";

import * as React from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  XAxis,
  YAxis,
} from "recharts";
import { reportData, formatIdNumber } from "@/lib/report-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

const timelineConfig: ChartConfig = {
  total: { label: "Total Pesan / Bulan", color: "var(--chart-1)" },
  activeUsers: { label: "Anggota Aktif / Bulan", color: "var(--chart-2)" },
};

const streamConfig: ChartConfig = {
  sekolahKuliah: { label: "Sekolah & Kuliah", color: "var(--chart-2)" },
  gamingUmum: { label: "Gaming Umum", color: "var(--chart-4)" },
  olahragaGym: { label: "Olahraga & Gym", color: "var(--chart-3)" },
  gachaDuit: { label: "Gacha & Duit", color: "var(--chart-5)" },
  umpatan: { label: "Umpatan / Profanity", color: "var(--chart-1)" },
};

const eduConfig: ChartConfig = {
  count: { label: "Jumlah Anggota", color: "var(--chart-2)" },
};

const campusConfig: ChartConfig = {
  count: { label: "Jumlah Anggota", color: "var(--chart-3)" },
};

export function Chapter6Eras() {
  const [timelineMetric, setTimelineMetric] = React.useState<"total" | "activeUsers">("total");

  return (
    <section id="bab-6" className="scroll-mt-32 py-14 space-y-10">
      {/* Chapter Header */}
      <div className="border-t-2 border-foreground pt-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-baseline">
        <div className="lg:col-span-2">
          <span className="font-mono text-4xl sm:text-5xl font-semibold text-primary tabular-nums">
            06
          </span>
        </div>
        <div className="lg:col-span-10 space-y-2">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight">
            Hidden Features: Evolusi 5 Era &amp; Anomali Data
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-3xl leading-relaxed">
            Rekam jejak bulanan selama 27 bulan yang menyingkap transformasi grup dari koordinasi Call of War dan Kartel PAS menjadi jaringan maba lintas 6 kampus Surabaya, beserta anomali paling unik dari 215 event sistem.
          </p>
        </div>
      </div>

      {/* 6.1 27-Month Volume Timeline */}
      <Card>
        <CardHeader className="border-b border-border pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <CardTitle className="text-base font-bold">
              6.1 Linimasa 27 Bulan Perserikatan Ambassing (Okt 2024 - Des 2026)
            </CardTitle>
            <CardDescription>
              Garis vertikal menandai titik balik sejarah: PAS &amp; Great Purge (Des &apos;24), Puncak Mabar (Mar &apos;25), SawitAI &amp; Dannies (Jan &apos;26), dan Ospek Maba (Agt &apos;26).
            </CardDescription>
          </div>
          <Tabs
            value={timelineMetric}
            onValueChange={(v) => {
              if (v === "total" || v === "activeUsers") setTimelineMetric(v);
            }}
          >
            <TabsList>
              <TabsTrigger value="total">Volume Pesan</TabsTrigger>
              <TabsTrigger value="activeUsers">Anggota Aktif</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardHeader>
        <CardContent className="pt-5">
          <ChartContainer config={timelineConfig} className="h-[320px] w-full aspect-auto">
            <AreaChart
              data={reportData.monthlySeries}
              margin={{ top: 18, right: 16, left: 0, bottom: 8 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="label"
                tickLine={false}
                axisLine={false}
                interval={2}
                tick={{ fontSize: 11 }}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                width={46}
                tickFormatter={(v) =>
                  timelineMetric === "total" && v >= 1000 ? `${(v / 1000).toFixed(0)}k` : `${v}`
                }
              />
              <ChartTooltip
                content={({ active, payload }) => {
                  if (!active || !payload?.length) return null;
                  const p = payload[0].payload as (typeof reportData.monthlySeries)[number];
                  return (
                    <div className="rounded-md border border-border bg-popover p-2.5 text-xs shadow-sm space-y-1">
                      <p className="font-semibold text-foreground">{p.label}</p>
                      <p className="text-[11px] text-primary font-medium">{p.era}</p>
                      <p className="font-mono tabular-nums text-muted-foreground">
                        Pesan: <b className="text-foreground">{formatIdNumber(p.total)}</b> | Aktif:{" "}
                        <b className="text-foreground">{p.activeUsers} org</b>
                      </p>
                    </div>
                  );
                }}
              />
              <ReferenceLine
                x="Des '24"
                stroke="var(--chart-1)"
                strokeDasharray="3 3"
                label={{ value: "Purge", position: "top", fontSize: 10, fill: "var(--chart-1)" }}
              />
              <ReferenceLine
                x="Mar '25"
                stroke="var(--chart-4)"
                strokeDasharray="3 3"
                label={{ value: "Puncak '25", position: "top", fontSize: 10, fill: "var(--chart-4)" }}
              />
              <ReferenceLine
                x="Jan '26"
                stroke="var(--chart-5)"
                strokeDasharray="3 3"
                label={{ value: "SawitAI", position: "top", fontSize: 10, fill: "var(--chart-5)" }}
              />
              <ReferenceLine
                x="Agt '26"
                stroke="var(--chart-3)"
                strokeDasharray="3 3"
                label={{ value: "Ospek Maba", position: "top", fontSize: 10, fill: "var(--chart-3)" }}
              />
              <Area
                type="monotone"
                dataKey={timelineMetric}
                stroke={timelineMetric === "total" ? "var(--chart-1)" : "var(--chart-2)"}
                fill={timelineMetric === "total" ? "var(--chart-1)" : "var(--chart-2)"}
                fillOpacity={0.18}
                strokeWidth={2.4}
              />
            </AreaChart>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* 6.2 Multi-Line Monthly Topic Evolution */}
      <Card>
        <CardHeader className="border-b border-border pb-4">
          <CardTitle className="text-base font-bold">
            6.2 Kurva Evolusi 5 Topik Utama Sepanjang 27 Bulan
          </CardTitle>
          <CardDescription>
            Perhatikan perpotongan besar di awal 2026: saat kurva Gaming melandai, Sekolah &amp; Kuliah serta Olahraga &amp; Gym langsung mengambil alih.
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-5">
          <ChartContainer config={streamConfig} className="h-[310px] w-full aspect-auto">
            <LineChart
              data={reportData.monthlySeries}
              margin={{ top: 8, right: 16, left: 0, bottom: 8 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="label"
                tickLine={false}
                axisLine={false}
                interval={2}
                tick={{ fontSize: 11 }}
              />
              <YAxis tickLine={false} axisLine={false} width={40} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Legend wrapperStyle={{ fontSize: 12, paddingTop: 6 }} />
              <Line
                type="monotone"
                dataKey="sekolahKuliah"
                name="Sekolah & Kuliah"
                stroke="var(--chart-2)"
                strokeWidth={2.3}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="gamingUmum"
                name="Gaming Umum"
                stroke="var(--chart-4)"
                strokeWidth={2.3}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="olahragaGym"
                name="Olahraga & Gym"
                stroke="var(--chart-3)"
                strokeWidth={2.4}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="gachaDuit"
                name="Gacha & Duit"
                stroke="var(--chart-5)"
                strokeWidth={1.8}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="umpatan"
                name="Umpatan / Profanity"
                stroke="var(--chart-1)"
                strokeWidth={1.8}
                dot={false}
              />
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* 6.3 Interactive 5-Era Chronicle Accordion */}
      <Card>
        <CardHeader className="border-b border-border pb-4">
          <CardTitle className="text-base font-bold">
            6.3 Kronik Lengkap 5 Era Perserikatan Ambassing
          </CardTitle>
          <CardDescription>
            Buka tiap era untuk membaca konteks peristiwa dan sorotan data utamanya.
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-2">
          <Accordion defaultValue={["ERA 01", "ERA 05"]}>
            {reportData.eras.map((era) => (
              <AccordionItem key={era.num} value={era.num}>
                <AccordionTrigger className="hover:no-underline py-4">
                  <div className="flex flex-wrap items-center gap-2.5 text-left">
                    <Badge variant="default" className="font-mono text-[11px]">
                      {era.num}
                    </Badge>
                    <span className="font-mono text-xs text-primary font-semibold">
                      {era.period}
                    </span>
                    <span className="font-heading text-sm sm:text-base font-bold text-foreground">
                      {era.title}
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-3 pb-4">
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {era.summary}
                  </p>
                  <div className="rounded-sm bg-muted/60 px-3.5 py-2.5 text-xs text-foreground">
                    <strong className="text-primary">Sorotan Data: </strong>
                    {era.highlight}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>

      {/* 6.4 Peminatan SMA -> Kampus 2026 + Busiest Days & Anomalies */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="border-b border-border pb-4">
            <CardTitle className="text-base font-bold">
              Peminatan SMA (SMAN 16 Surabaya)
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <ChartContainer config={eduConfig} className="h-[220px] w-full aspect-auto">
              <BarChart
                data={reportData.peminatanSma}
                layout="vertical"
                margin={{ top: 4, right: 20, left: 6, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" tickLine={false} axisLine={false} />
                <YAxis
                  dataKey="label"
                  type="category"
                  width={158}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 11 }}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="count" name="Anggota" fill="var(--chart-2)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="border-b border-border pb-4">
            <CardTitle className="text-base font-bold">
              Sebaran Kampus &amp; Jalur 2026 (20 Terdeteksi)
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <ChartContainer config={campusConfig} className="h-[220px] w-full aspect-auto">
              <BarChart
                data={reportData.kampus2026}
                layout="vertical"
                margin={{ top: 4, right: 20, left: 6, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" tickLine={false} axisLine={false} />
                <YAxis
                  dataKey="label"
                  type="category"
                  width={136}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 11 }}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="count" name="Anggota" fill="var(--chart-3)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-md border border-border bg-card p-6 space-y-3">
          <h3 className="font-heading text-base font-bold">
            5 Hari Tersibuk Sepanjang Sejarah
          </h3>
          <ol className="space-y-2">
            {reportData.meta.topBusiestDays.map((day, idx) => (
              <li
                key={day.date}
                className="flex items-center justify-between text-xs sm:text-sm border-b border-border/50 pb-1.5 last:border-0"
              >
                <span className="font-mono text-foreground">
                  <span className="text-primary font-semibold mr-2">0{idx + 1}.</span>
                  {day.date}
                </span>
                <span className="font-mono font-semibold tabular-nums">
                  {formatIdNumber(day.count)} pesan
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="rounded-md border border-border bg-card p-6 space-y-3">
          <h3 className="font-heading text-base font-bold">
            Anomali Tersembunyi (215 Event Sistem)
          </h3>
          <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground leading-relaxed list-disc pl-4">
            <li>
              <strong className="text-foreground">The Great Purge (14 Des 2024, 14.34):</strong>{" "}
              Rangga mengeluarkan 11 orang sekaligus dalam 1 menit.
            </li>
            <li>
              <strong className="text-foreground">Tukang Tarik Kronis:</strong> Risky menghapus 18,0% pesan secara rutin di 27 dari 27 bulan.
            </li>
            <li>
              <strong className="text-foreground">Dual-Account Lore:</strong> Akun alt Evan (~Laeticia:3, 516 pesan) jauh lebih kalong (10,7%) dan berbahasa Inggris (43/1k).
            </li>
            <li>
              <strong className="text-foreground">AI Roast War (5 Jan 2026):</strong> Salman memasang SawitAI di nomor WA pribadinya untuk duel roast melawan Meta AI.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
