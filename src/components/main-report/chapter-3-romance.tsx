"use client";

import * as React from "react";
import Link from "next/link";
import { Bar, BarChart, CartesianGrid, Cell, XAxis, YAxis } from "recharts";
import { ScalesIcon, ArrowSquareOutIcon } from "@phosphor-icons/react";
import { reportData } from "@/lib/report-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

const romanceConfig: ChartConfig = {
  count: { label: "Jumlah Anggota", color: "var(--chart-1)" },
};

const BAR_COLORS = ["var(--chart-1)", "var(--chart-4)", "var(--chart-5)", "var(--chart-2)"];

export function Chapter3Romance() {
  const [statusFilter, setStatusFilter] = React.useState("all");

  const visibleGroups =
    statusFilter === "all"
      ? reportData.romanceDossier
      : reportData.romanceDossier.filter((g) => g.key === statusFilter);

  return (
    <section id="bab-3" className="scroll-mt-32 py-14 space-y-10">
      {/* Chapter Header */}
      <div className="border-t-2 border-foreground pt-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-baseline">
        <div className="lg:col-span-2">
          <span className="font-mono text-4xl sm:text-5xl font-semibold text-primary tabular-nums">
            03
          </span>
        </div>
        <div className="lg:col-span-10 space-y-2">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight">
            Analisis Khusus: Crush, Pacar &amp; False Alarm
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-3xl leading-relaxed">
            Investigasi forensik berbekal tanggal dan kutipan asli untuk memilah siapa yang sungguh melanggar &ldquo;UU Ambassing Alinea 1&rdquo;, siapa yang gamon bertahun-tahun, dan siapa yang hanya dikira punya pacar padahal ngobrol dengan waifu 2D atau bot AI.
          </p>
        </div>
      </div>

      {/* Top Split: UU Ambassing Verdict + Recharts Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 rounded-md border border-primary/35 bg-accent/50 p-6 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-primary">
              <ScalesIcon className="size-4" aria-hidden="true" />
              PASAL KERAMAT GRUP
            </div>
            <h3 className="font-heading text-xl font-bold text-foreground">
              Undang-Undang Ambassing Alinea 1
            </h3>
            <blockquote className="text-sm text-foreground leading-relaxed space-y-2 border-l-2 border-primary pl-4">
              <p>&ldquo;Ingat undang-undang Ambassing alinea 1: Punya pacar gebukin.&rdquo; (Moreo, 19 Agt 2026)</p>
              <p>&ldquo;Rule 1 ambassing: Kalo ketahuan punya pacar ditentang bijinya masing-masing.&rdquo; (Abyan, 6 Jun 2026)</p>
            </blockquote>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Karena aturan tidak tertulis inilah hampir semua tersangka otomatis pasang mode menyangkal tiap kali kegep, sehingga analisis ini memverifikasi konteks penuh dan bukan sekadar hitung kata mentah.
          </p>
        </div>

        <Card className="lg:col-span-7">
          <CardHeader className="border-b border-border pb-4">
            <CardTitle className="text-base font-bold">
              Distribusi Status Asmara 25 Anggota Manusia
            </CardTitle>
            <CardDescription>
              64% anggota masih berada di kubu solo, waifu 2D, atau belum menunjukkan jejak asmara nyata.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            <ChartContainer config={romanceConfig} className="h-[220px] w-full aspect-auto">
              <BarChart
                data={reportData.romanceSummary}
                layout="vertical"
                margin={{ top: 4, right: 24, left: 10, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" domain={[0, 18]} tickLine={false} axisLine={false} />
                <YAxis
                  dataKey="category"
                  type="category"
                  width={158}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 11.5 }}
                />
                <ChartTooltip
                  content={
                    <ChartTooltipContent
                      formatter={(val, _name, item) =>
                        `${val} orang (${item.payload.pct}%): ${item.payload.members}`
                      }
                    />
                  }
                />
                <Bar dataKey="count" name="Anggota" radius={[0, 4, 4, 0]}>
                  {reportData.romanceSummary.map((entry, idx) => (
                    <Cell key={entry.key} fill={BAR_COLORS[idx % BAR_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Filter Tabs + Forensic Evidence Cards */}
      <div className="space-y-6">
        <div className="overflow-x-auto pb-1">
          <Tabs value={statusFilter} onValueChange={setStatusFilter}>
            <TabsList>
              <TabsTrigger value="all">Semua Kategori</TabsTrigger>
              <TabsTrigger value="Punya Pacar">Punya Pacar (2)</TabsTrigger>
              <TabsTrigger value="Crush / Gamon">Crush &amp; Gamon (5)</TabsTrigger>
              <TabsTrigger value="Indikasi Samar">Indikasi Samar (2)</TabsTrigger>
              <TabsTrigger value="Solo">False Alarm &amp; Solo</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="space-y-8">
          {visibleGroups.map((grp) => (
            <div key={grp.key} className="space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-2">
                <h3 className="font-heading text-sm sm:text-base font-bold tracking-tight text-foreground">
                  {grp.category}
                </h3>
                <Badge variant="outline" className="font-mono text-xs">
                  {grp.items.length} berkas
                </Badge>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {grp.items.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-md border border-border bg-card p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h4 className="font-heading text-base font-bold text-foreground">
                            {item.name}
                          </h4>
                          <p className="text-xs font-medium text-primary mt-0.5">{item.status}</p>
                        </div>
                        {item.slug ? (
                          <Link
                            href={`/rapor/${item.slug}`}
                            className="inline-flex shrink-0 items-center gap-1 rounded-sm border border-border px-2.5 py-1 text-xs font-medium hover:bg-muted transition-colors"
                          >
                            Rapor
                            <ArrowSquareOutIcon className="size-3.5" aria-hidden="true" />
                          </Link>
                        ) : null}
                      </div>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                    <div className="rounded-sm bg-muted/65 px-3 py-2 font-mono text-[11px] text-foreground leading-relaxed">
                      <span className="font-semibold text-primary">Bukti: </span>
                      {item.proof}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
