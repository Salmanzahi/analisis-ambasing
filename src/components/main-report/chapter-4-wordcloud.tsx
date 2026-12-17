"use client";

import * as React from "react";
import Link from "next/link";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { reportData, formatIdNumber } from "@/lib/report-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

type WordTab = "all" | "2024" | "2025" | "2026";

const emojiConfig: ChartConfig = {
  count: { label: "Jumlah Pemakaian", color: "var(--chart-4)" },
};

const WORD_PALETTE = [
  "var(--foreground)",
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
];

export function Chapter4WordCloud() {
  const [tab, setTab] = React.useState<WordTab>("all");
  const [viewMode, setViewMode] = React.useState<"interactive" | "spiral">("interactive");
  const [selectedWord, setSelectedWord] = React.useState<{
    word: string;
    count: number;
    rank: number;
  } | null>(null);

  const words = React.useMemo(() => {
    const src =
      tab === "all" ? reportData.words.overallTop : reportData.words.byYearTop[tab];
    return src.slice(0, 56);
  }, [tab]);

  React.useEffect(() => {
    setSelectedWord(null);
  }, [tab]);

  const maxCount = words[0]?.count ?? 1;
  const minCount = words[words.length - 1]?.count ?? 1;

  // Deterministic interleaved ordering so biggest words anchor center-ish visually without chaos
  const arrangedWords = React.useMemo(() => {
    return words
      .map((w, idx) => ({ ...w, rank: idx + 1, hash: (idx * 17 + w.word.length * 13) % 100 }))
      .sort((a, b) => a.hash - b.hash);
  }, [words]);

  const topEmojis = reportData.words.topEmojisGroup.slice(0, 10);

  return (
    <section id="bab-4" className="scroll-mt-32 py-14 space-y-10">
      {/* Chapter Header */}
      <div className="border-t-2 border-foreground pt-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-baseline">
        <div className="lg:col-span-2">
          <span className="font-mono text-4xl sm:text-5xl font-semibold text-primary tabular-nums">
            04
          </span>
        </div>
        <div className="lg:col-span-10 space-y-2">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight">
            Analisis Word Cloud &amp; Sidik Jari Emoji
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-3xl leading-relaxed">
            Visualisasi kosakata dominan Perserikatan Ambassing secara menyeluruh dan lintas tahun (2024, 2025, 2026) setelah penyaringan kata sambung Jawa/Suroboyoan, Indonesia, Inggris, dan noise sistem.
          </p>
        </div>
      </div>

      {/* Interactive / 300-DPI Word Cloud Card */}
      <Card>
        <CardHeader className="border-b border-border pb-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1">
            <CardTitle className="text-base font-bold">
              4.1 Eksplorator Word Cloud Grup &amp; Evolusi 3 Era
            </CardTitle>
            <CardDescription>
              Klik kata mana saja untuk melihat peringkat dan frekuensi eksaknya, atau beralih ke tampilan spiral cetak 300-DPI.
            </CardDescription>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Tabs
              value={tab}
              onValueChange={(v) => {
                if (v === "all" || v === "2024" || v === "2025" || v === "2026") setTab(v);
              }}
            >
              <TabsList>
                <TabsTrigger value="all">Grup Utuh</TabsTrigger>
                <TabsTrigger value="2024">2024</TabsTrigger>
                <TabsTrigger value="2025">2025</TabsTrigger>
                <TabsTrigger value="2026">2026</TabsTrigger>
              </TabsList>
            </Tabs>
            <div className="inline-flex rounded-md border border-border p-0.5 bg-muted/40">
              <Button
                size="xs"
                variant={viewMode === "interactive" ? "default" : "ghost"}
                onClick={() => setViewMode("interactive")}
              >
                Interaktif
              </Button>
              <Button
                size="xs"
                variant={viewMode === "spiral" ? "default" : "ghost"}
                onClick={() => setViewMode("spiral")}
              >
                Cetak 300-DPI
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="pt-6 space-y-5">
          {viewMode === "interactive" ? (
            <>
              <div className="rounded-md border border-border bg-muted/25 p-5 sm:p-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-2.5 min-h-[300px]">
                {arrangedWords.map((item) => {
                  const norm =
                    maxCount === minCount
                      ? 1
                      : Math.pow((item.count - minCount) / (maxCount - minCount), 0.65);
                  const fontSize = Math.round(13 + norm * 31);
                  const color = WORD_PALETTE[item.rank % WORD_PALETTE.length];
                  const isSel = selectedWord?.word === item.word;
                  return (
                    <button
                      key={item.word}
                      type="button"
                      onClick={() => setSelectedWord(item)}
                      className={`font-heading leading-none transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-ring rounded-xs px-1 py-0.5 ${
                        isSel ? "ring-2 ring-primary bg-primary/10" : ""
                      }`}
                      style={{
                        fontSize: `${fontSize}px`,
                        fontWeight: item.rank <= 12 ? 800 : item.rank <= 28 ? 700 : 500,
                        color,
                      }}
                    >
                      {item.word}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-sm bg-muted/50 px-4 py-2.5 text-xs">
                {selectedWord ? (
                  <p className="text-foreground">
                    Kata terpilih:{" "}
                    <strong className="font-mono text-primary">{selectedWord.word}</strong>{" "}
                    (peringkat <strong className="font-mono">#{selectedWord.rank}</strong>, muncul{" "}
                    <strong className="font-mono tabular-nums">
                      {formatIdNumber(selectedWord.count)} kali
                    </strong>{" "}
                    pada cakupan {tab === "all" ? "2024-2026" : `tahun ${tab}`}).
                  </p>
                ) : (
                  <p className="text-muted-foreground">
                    Klik kata apa pun di atas untuk memeriksa frekuensi akuratnya di arsip chat.
                  </p>
                )}
                <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                  Top 56 kata ditampilkan
                </span>
              </div>
            </>
          ) : (
            <div className="space-y-4">
              <div className="rounded-md border border-border overflow-hidden bg-[#FDFCF9] p-3">
                <img
                  src={tab === "all" ? "/wordclouds/group_overall.png" : "/wordclouds/group_years.png"}
                  alt={
                    tab === "all"
                      ? "Word Cloud Spiral 300-DPI Keseluruhan Grup Perserikatan Ambassing"
                      : "Perbandingan Word Cloud Spiral 300-DPI Era 2024, 2025, dan 2026"
                  }
                  width={1800}
                  height={840}
                  className="w-full h-auto rounded-sm"
                />
              </div>
              <p className="text-xs text-muted-foreground">
                {tab === "all"
                  ? "Versi spiral 300-DPI menampilkan 105 kata teratas grup utuh. Beralih ke tab 2024, 2025, atau 2026 untuk melihat perbandingan triptik tiga era."
                  : "Triptik perbandingan kosakata 3 era: 2024 didominasi PAS dan Call of War, 2025 oleh Arena Breakout dan gacha, 2026 oleh gym, UTBK, dan kuliah."}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* 4.2 Emoji Fingerprint + Personal Word Cloud Callout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card className="lg:col-span-7">
          <CardHeader className="border-b border-border pb-4">
            <CardTitle className="text-base font-bold">
              4.2 Top 10 Emoji Paling Dominan di Grup
            </CardTitle>
            <CardDescription>
              Perpaduan tawa (Marko), brainrot 2025-2026 (Rasya, Syauqi, Moreo), dan monopoli emoji terong.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            <ChartContainer config={emojiConfig} className="h-[290px] w-full aspect-auto">
              <BarChart
                data={topEmojis}
                margin={{ top: 8, right: 16, left: 0, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="emoji"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 18 }}
                />
                <YAxis tickLine={false} axisLine={false} width={44} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar
                  dataKey="count"
                  name="Jumlah Pemakaian"
                  fill="var(--chart-4)"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          <div className="rounded-md border border-border bg-card p-6 space-y-2.5 flex-1">
            <h3 className="font-heading text-base font-bold">
              Cerita di Balik Sidik Jari Emoji
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Setiap emoji teratas punya penguasa tunggal: tawa ngakak (dipimpin Marko 494x), tengkorak (Rasya 152x dan Syauqi 143x), bunga layu khas brainrot 2025-2026 (Rasya 151x, Moreo 95x, Nopal 55x), emoji terong yang dimonopoli Moreo sendirian (273x), serta moai oleh Udin (115x) dan Kevan (62x).
            </p>
          </div>
          <div className="rounded-md border border-border bg-card p-6 space-y-3">
            <h3 className="font-heading text-base font-bold">
              Word Cloud Pribadi per Anggota
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Masing-masing dari 25 anggota memiliki Word Cloud Pribadi berbobot log-odds distinctiveness di halaman Rapor Personal, menonjolkan kata paling unik tiap orang seperti <span className="font-mono text-foreground">armory</span> (Risky), <span className="font-mono text-foreground">bapuk</span> (Abyan), <span className="font-mono text-foreground">koyoke</span> (Syauqi), dan <span className="font-mono text-foreground">lak</span> (Dannies).
            </p>
            <Link
              href="/rapor"
              className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Buka Word Cloud 25 Anggota
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
