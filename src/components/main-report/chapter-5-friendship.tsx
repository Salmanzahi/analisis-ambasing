"use client";

import * as React from "react";
import Link from "next/link";
import { Bar, BarChart, CartesianGrid, Legend, XAxis, YAxis } from "recharts";
import { ArrowSquareOutIcon } from "@phosphor-icons/react";
import { reportData, formatIdNumber, type NetworkNode } from "@/lib/report-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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

const duoConfig: ChartConfig = {
  weight: { label: "Interaksi Berbalas", color: "var(--chart-1)" },
};

const mentionConfig: ChartConfig = {
  received: { label: "Di-mention (@)", color: "var(--chart-1)" },
  sent: { label: "Nge-mention (@)", color: "var(--chart-2)" },
};

export function Chapter5Friendship() {
  const [selectedNodeId, setSelectedNodeId] = React.useState<string>("Rasya");
  const [hoveredPair, setHoveredPair] = React.useState<{
    row: string;
    col: string;
    val: number;
  } | null>(null);

  const nodeMap = React.useMemo(() => {
    const map = new Map<string, NetworkNode>();
    reportData.network.nodes.forEach((n) => map.set(n.id, n));
    return map;
  }, []);

  const selectedNode = nodeMap.get(selectedNodeId) ?? reportData.network.nodes[0];
  const selectedMember = reportData.members.find((m) => m.name === selectedNode.id);

  const connectedSet = React.useMemo(() => {
    const s = new Set<string>([selectedNode.id]);
    reportData.network.edges.forEach((e) => {
      if (e.u === selectedNode.id) s.add(e.v);
      if (e.v === selectedNode.id) s.add(e.u);
    });
    return s;
  }, [selectedNode.id]);

  const maxEdgeWeight = reportData.network.edges[0]?.weight ?? 1;
  const maxMatrixVal = React.useMemo(() => {
    let m = 1;
    reportData.network.matrix16.forEach((row) =>
      row.forEach((v) => {
        if (v > m) m = v;
      })
    );
    return m;
  }, []);

  return (
    <section id="bab-5" className="scroll-mt-32 py-14 space-y-10">
      {/* Chapter Header */}
      <div className="border-t-2 border-foreground pt-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-baseline">
        <div className="lg:col-span-2">
          <span className="font-mono text-4xl sm:text-5xl font-semibold text-primary tabular-nums">
            05
          </span>
        </div>
        <div className="lg:col-span-10 space-y-2">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight">
            Analisis Jejaring &amp; Kecenderungan Pertemanan
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-3xl leading-relaxed">
            Pemetaan graf interaksi berbalas (jendela 3 menit), deteksi dua komunitas alami via greedy modularity, matriks intensitas Top 16, pasangan Best Duo, dan peta sentralitas @mention.
          </p>
        </div>
      </div>

      {/* 5.1 Interactive Social Network Graph + Inspector Panel */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <Card className="xl:col-span-8">
          <CardHeader className="border-b border-border pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <CardTitle className="text-base font-bold">
                5.1 Graf Jejaring Pertemanan 25 Anggota (Interaktif)
              </CardTitle>
              <CardDescription>
                Klik titik anggota mana pun untuk menyorot koneksi terkuatnya dan membaca profil lingkaran pertemanan di panel kanan.
              </CardDescription>
            </div>
            <div className="flex items-center gap-3 text-xs shrink-0">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <span className="size-2.5 rounded-xs bg-[var(--chart-1)]" />
                Circle 1
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <span className="size-2.5 rounded-xs bg-[var(--chart-2)]" />
                Circle 2
              </span>
            </div>
          </CardHeader>
          <CardContent className="pt-4 overflow-x-auto">
            <svg
              viewBox="0 0 1000 560"
              role="img"
              aria-label="Graf jejaring pertemanan 25 anggota Perserikatan Ambassing"
              className="w-full h-auto min-w-[620px] rounded-md bg-muted/25 border border-border/60"
            >
              {/* Subtle community cluster backdrops */}
              <circle
                cx="265"
                cy="280"
                r="225"
                fill="var(--chart-1)"
                fillOpacity="0.04"
                stroke="var(--chart-1)"
                strokeOpacity="0.2"
                strokeDasharray="4 4"
              />
              <circle
                cx="715"
                cy="280"
                r="240"
                fill="var(--chart-2)"
                fillOpacity="0.04"
                stroke="var(--chart-2)"
                strokeOpacity="0.2"
                strokeDasharray="4 4"
              />
              <text
                x="265"
                y="34"
                textAnchor="middle"
                fill="var(--chart-1)"
                fontSize="12"
                fontWeight="700"
              >
                CIRCLE 1: POROS GAMER &amp; XII-5 (118.150 PESAN)
              </text>
              <text
                x="715"
                y="34"
                textAnchor="middle"
                fill="var(--chart-2)"
                fontSize="12"
                fontWeight="700"
              >
                CIRCLE 2: POROS GYM, XII-6 &amp; KAMPUS (68.517 PESAN)
              </text>

              {/* Edges */}
              {reportData.network.edges.map((e) => {
                const u = nodeMap.get(e.u);
                const v = nodeMap.get(e.v);
                if (!u || !v) return null;
                const isHighlighted =
                  e.u === selectedNode.id || e.v === selectedNode.id;
                const width = 0.8 + (e.weight / maxEdgeWeight) * 5.2;
                return (
                  <line
                    key={`${e.u}-${e.v}`}
                    x1={u.x}
                    y1={u.y}
                    x2={v.x}
                    y2={v.y}
                    stroke={isHighlighted ? "var(--primary)" : "var(--muted-foreground)"}
                    strokeWidth={isHighlighted ? Math.max(2, width) : width * 0.7}
                    strokeOpacity={isHighlighted ? 0.85 : 0.14}
                  />
                );
              })}

              {/* Nodes */}
              {reportData.network.nodes.map((node) => {
                const radius = 9 + Math.sqrt(node.total / 27567) * 18;
                const isSel = node.id === selectedNode.id;
                const isConn = connectedSet.has(node.id);
                const fill =
                  node.communityId === 0 ? "var(--chart-1)" : "var(--chart-2)";
                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    role="button"
                    tabIndex={0}
                    aria-label={`Pilih ${node.id} (${formatIdNumber(node.total)} pesan)`}
                    onClick={() => setSelectedNodeId(node.id)}
                    onKeyDown={(ev) => {
                      if (ev.key === "Enter" || ev.key === " ") {
                        ev.preventDefault();
                        setSelectedNodeId(node.id);
                      }
                    }}
                    className="cursor-pointer outline-none"
                  >
                    {isSel ? (
                      <circle
                        r={radius + 5}
                        fill="none"
                        stroke="var(--foreground)"
                        strokeWidth={2}
                      />
                    ) : null}
                    <circle
                      r={radius}
                      fill={fill}
                      fillOpacity={isConn ? 0.95 : 0.25}
                      stroke="var(--background)"
                      strokeWidth={1.8}
                    />
                    <text
                      y={radius + (isSel ? 18 : 14)}
                      textAnchor="middle"
                      fill="var(--foreground)"
                      fillOpacity={isConn ? 1 : 0.45}
                      fontSize={isSel ? "12" : "10.5"}
                      fontWeight={isSel || node.rank <= 10 ? "700" : "500"}
                    >
                      {node.shortName}
                    </text>
                  </g>
                );
              })}
            </svg>
          </CardContent>
        </Card>

        {/* Inspector Sidebar */}
        <Card className="xl:col-span-4 flex flex-col justify-between">
          <CardHeader className="border-b border-border pb-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <Badge variant="outline" className="font-mono text-[11px] mb-1.5">
                  #{String(selectedNode.rank).padStart(2, "0")} / 25
                </Badge>
                <CardTitle className="text-xl font-bold">{selectedNode.id}</CardTitle>
                <CardDescription>
                  {selectedMember?.circleLabel}
                </CardDescription>
              </div>
              <Link
                href={`/rapor/${selectedNode.slug}`}
                className="inline-flex h-8 items-center gap-1 rounded-md bg-primary px-3 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                Rapor
                <ArrowSquareOutIcon className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </CardHeader>

          <CardContent className="pt-5 space-y-5 flex-1">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-sm bg-muted/60 p-3">
                <p className="text-[11px] text-muted-foreground">Total Pesan</p>
                <p className="font-mono text-lg font-semibold tabular-nums">
                  {formatIdNumber(selectedNode.total)}
                </p>
              </div>
              <div className="rounded-sm bg-muted/60 p-3">
                <p className="text-[11px] text-muted-foreground">Bobot Koneksi</p>
                <p className="font-mono text-lg font-semibold tabular-nums">
                  {formatIdNumber(selectedNode.weightedDegree)}
                </p>
              </div>
            </div>

            {selectedMember ? (
              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-foreground">
                  Top 5 Bestie Terdekat ({selectedNode.shortName})
                </p>
                <div className="space-y-2">
                  {selectedMember.topBesties.map((b, i) => (
                    <div
                      key={b.name}
                      className="flex items-center justify-between text-xs border-b border-border/50 pb-1.5 last:border-0"
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedNodeId(b.name)}
                        className="font-medium text-foreground hover:text-primary hover:underline text-left"
                      >
                        #{i + 1} {b.name}
                      </button>
                      <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                        {formatIdNumber(b.count)} ({b.pctOfUser}%)
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="rounded-sm border border-border p-3 text-xs text-muted-foreground leading-relaxed">
              Segitiga emas <strong className="text-foreground">Evan, Rasya, dan Risky</strong> menyumbang 14.643 interaksi berbalas di Circle 1, sedangkan poros <strong className="text-foreground">Moreo, Nopal, dan Kemal</strong> menggerakkan Circle 2 dan agenda gym 2026.
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 5.2 Interactive 16x16 Interaction Heatmap */}
      <Card>
        <CardHeader className="border-b border-border pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <CardTitle className="text-base font-bold">
              5.2 Matriks Intensitas Interaksi Top 16 Anggota
            </CardTitle>
            <CardDescription>
              Jumlah transisi balasan chat (jendela 3 menit) di antara 16 anggota paling aktif.
            </CardDescription>
          </div>
          <div className="font-mono text-xs px-3 py-1.5 rounded-sm bg-muted tabular-nums min-w-[240px] text-center sm:text-right">
            {hoveredPair
              ? `${hoveredPair.row} & ${hoveredPair.col}: ${formatIdNumber(hoveredPair.val)} balasan`
              : "Sorot sel matriks untuk detail pasangan"}
          </div>
        </CardHeader>
        <CardContent className="pt-5 overflow-x-auto">
          <div className="min-w-[680px]">
            <div className="grid grid-cols-[84px_repeat(16,minmax(0,1fr))] gap-1 mb-1">
              <div />
              {reportData.network.top16Names.map((col) => (
                <div
                  key={col}
                  className="text-[10px] font-mono text-muted-foreground text-center truncate"
                  title={col}
                >
                  {col.split(" ")[0].slice(0, 5)}
                </div>
              ))}
            </div>
            {reportData.network.top16Names.map((rowName, rIdx) => (
              <div
                key={rowName}
                className="grid grid-cols-[84px_repeat(16,minmax(0,1fr))] gap-1 mb-1 items-center"
              >
                <div className="text-[11px] font-medium truncate pr-2" title={rowName}>
                  {rowName.replace("Fakhruddin (Udin)", "Udin").replace("Rafi (~R)", "Rafi")}
                </div>
                {reportData.network.matrix16[rIdx].map((val, cIdx) => {
                  const colName = reportData.network.top16Names[cIdx];
                  const ratio = Math.pow(val / maxMatrixVal, 0.55);
                  return (
                    <button
                      key={cIdx}
                      type="button"
                      disabled={rIdx === cIdx}
                      onMouseEnter={() =>
                        setHoveredPair({
                          row: rowName.split(" ")[0],
                          col: colName.split(" ")[0],
                          val,
                        })
                      }
                      onFocus={() =>
                        setHoveredPair({
                          row: rowName.split(" ")[0],
                          col: colName.split(" ")[0],
                          val,
                        })
                      }
                      aria-label={`${rowName} dan ${colName}: ${val} balasan`}
                      className="h-6 rounded-[2px] border border-border/30 transition-transform hover:scale-110 disabled:opacity-25 disabled:hover:scale-100"
                      style={{
                        backgroundColor:
                          rIdx === cIdx
                            ? "var(--muted)"
                            : `color-mix(in srgb, var(--chart-2) ${Math.max(
                                8,
                                Math.round(ratio * 95)
                              )}%, var(--muted))`,
                      }}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 5.3 Top 12 Best Duos + Mention Centrality Recharts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="border-b border-border pb-4">
            <CardTitle className="text-base font-bold">
              5.3 Top 12 Pasangan Best Duo
            </CardTitle>
            <CardDescription>
              Pasangan dengan frekuensi balas-balasan chat tertinggi sepanjang 27 bulan.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            <ChartContainer config={duoConfig} className="h-[340px] w-full aspect-auto">
              <BarChart
                data={reportData.network.topDuos}
                layout="vertical"
                margin={{ top: 4, right: 20, left: 6, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" tickLine={false} axisLine={false} />
                <YAxis
                  dataKey="pair"
                  type="category"
                  width={118}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 11 }}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar
                  dataKey="weight"
                  name="Balasan <= 3 mnt"
                  fill="var(--chart-1)"
                  radius={[0, 4, 4, 0]}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="border-b border-border pb-4">
            <CardTitle className="text-base font-bold">
              5.4 Radar Popularitas @Mention (Top 12)
            </CardTitle>
            <CardDescription>
              Rasya (1.229x) paling sering dicari satu grup, sementara Moreo paling aktif memanggil orang.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            <ChartContainer config={mentionConfig} className="h-[340px] w-full aspect-auto">
              <BarChart
                data={reportData.network.mentionTop12}
                layout="vertical"
                margin={{ top: 4, right: 16, left: 4, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" tickLine={false} axisLine={false} />
                <YAxis
                  dataKey="name"
                  type="category"
                  width={74}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 11 }}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Legend verticalAlign="top" wrapperStyle={{ fontSize: 12, paddingBottom: 8 }} />
                <Bar
                  dataKey="received"
                  name="Di-mention (@)"
                  fill="var(--chart-1)"
                  radius={[0, 3, 3, 0]}
                />
                <Bar
                  dataKey="sent"
                  name="Nge-mention (@)"
                  fill="var(--chart-2)"
                  radius={[0, 3, 3, 0]}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Best Duo Dynamics Table */}
      <Card>
        <CardHeader className="border-b border-border pb-4">
          <CardTitle className="text-base font-bold">
            Dinamika Top 10 Pasangan Best Duo
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-16">Rank</TableHead>
                <TableHead className="min-w-[180px]">Pasangan</TableHead>
                <TableHead className="text-right">Balasan</TableHead>
                <TableHead className="min-w-[280px]">Dinamika Khas</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reportData.network.topDuos.slice(0, 10).map((duo) => (
                <TableRow key={duo.rank}>
                  <TableCell className="font-mono text-xs font-semibold text-primary">
                    #{String(duo.rank).padStart(2, "0")}
                  </TableCell>
                  <TableCell className="font-semibold">
                    <Link href={`/rapor/${duo.uSlug}`} className="hover:text-primary hover:underline">
                      {duo.u}
                    </Link>{" "}
                    <span className="text-muted-foreground">&amp;</span>{" "}
                    <Link href={`/rapor/${duo.vSlug}`} className="hover:text-primary hover:underline">
                      {duo.v}
                    </Link>
                  </TableCell>
                  <TableCell className="text-right font-mono font-semibold tabular-nums">
                    {formatIdNumber(duo.weight)}
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">{duo.note}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </section>
  );
}
