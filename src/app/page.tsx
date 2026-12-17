import Link from "next/link";
import { UsersThreeIcon, BookOpenTextIcon, FilePdfIcon } from "@phosphor-icons/react/dist/ssr";
import { reportData, formatIdNumber } from "@/lib/report-data";
import { ChapterNav } from "@/components/main-report/chapter-nav";
import { Chapter1Basics } from "@/components/main-report/chapter-1-basics";
import { Chapter2Members } from "@/components/main-report/chapter-2-members";
import { Chapter3Romance } from "@/components/main-report/chapter-3-romance";
import { Chapter4WordCloud } from "@/components/main-report/chapter-4-wordcloud";
import { Chapter5Friendship } from "@/components/main-report/chapter-5-friendship";
import { Chapter6Eras } from "@/components/main-report/chapter-6-eras";
import { Chapter7Conclusion } from "@/components/main-report/chapter-7-conclusion";
import { SectionReveal } from "@/components/section-reveal";

export default function HomePage() {
  const top3 = reportData.members.slice(0, 3);

  return (
    <div>
      {/* Editorial Asymmetric Masthead Hero (Fits inside initial viewport, max 4 text elements, zero eyebrow pill) */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-7 space-y-6">
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.6rem] font-extrabold tracking-tight leading-[1.06] text-foreground">
                Perserikatan Ambassing{" "}
                <span className="text-primary">dalam 187.735 Pesan</span>
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground max-w-[58ch] leading-relaxed">
                Bedah data 27 bulan dari era Call of War, Kartel PAS, dan The Great Purge hingga UTBK, gym, dan kuliah maba 2026.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/rapor"
                  className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors whitespace-nowrap"
                >
                  <UsersThreeIcon className="size-4" aria-hidden="true" />
                  Buka 25 Rapor Personal
                </Link>
                <a
                  href="#bab-1"
                  className="inline-flex h-11 items-center gap-2 rounded-md border border-border bg-background px-5 text-sm font-medium text-foreground hover:bg-muted transition-colors whitespace-nowrap"
                >
                  <BookOpenTextIcon className="size-4" aria-hidden="true" />
                  Mulai Baca Bab 01
                </a>
                <a
                  href={reportData.meta.mainPdfUrl}
                  download
                  className="inline-flex h-11 items-center gap-2 rounded-md border border-border bg-background px-4 text-sm font-medium text-foreground hover:bg-muted transition-colors whitespace-nowrap"
                >
                  <FilePdfIcon className="size-4 text-primary" aria-hidden="true" />
                  Unduh PDF
                </a>
              </div>
            </div>

            {/* Right Column: Live Editorial Dossier Ledger (Real evidence from chat export) */}
            <div className="lg:col-span-5 rounded-md border border-border bg-background p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <span className="font-heading text-sm font-bold text-foreground">
                  Ringkasan Arsip Data
                </span>
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  11 Okt 2024 - 17 Des 2026
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-0.5">
                  <p className="text-xs text-muted-foreground">Total Pesan</p>
                  <p className="font-mono text-2xl font-semibold tabular-nums text-foreground">
                    {formatIdNumber(reportData.meta.totalMessages)}
                  </p>
                </div>
                <div className="space-y-0.5">
                  <p className="text-xs text-muted-foreground">Anggota + Bot AI</p>
                  <p className="font-mono text-2xl font-semibold tabular-nums text-foreground">
                    25 + 2
                  </p>
                </div>
                <div className="space-y-0.5">
                  <p className="text-xs text-muted-foreground">Hari Aktif</p>
                  <p className="font-mono text-2xl font-semibold tabular-nums text-foreground">
                    {reportData.meta.activeDays}
                  </p>
                </div>
                <div className="space-y-0.5">
                  <p className="text-xs text-muted-foreground">Rata-Rata / Hari</p>
                  <p className="font-mono text-2xl font-semibold tabular-nums text-primary">
                    {reportData.meta.avgMsgsPerDay}
                  </p>
                </div>
              </div>

              <div className="border-t border-border pt-4 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-foreground">Puncak Volume Anggota</span>
                  <Link href="/rapor" className="text-primary hover:underline font-medium">
                    Lihat semua 25
                  </Link>
                </div>
                <div className="space-y-1.5">
                  {top3.map((m) => (
                    <Link
                      key={m.slug}
                      href={`/rapor/${m.slug}`}
                      className="flex items-center justify-between rounded-sm px-2.5 py-1.5 text-xs hover:bg-muted transition-colors"
                    >
                      <span className="font-medium text-foreground">
                        <span className="font-mono text-primary mr-2">
                          #{String(m.rank).padStart(2, "0")}
                        </span>
                        {m.name}
                        <span className="text-muted-foreground ml-2 hidden sm:inline">
                          ({m.campusGroup})
                        </span>
                      </span>
                      <span className="font-mono font-semibold tabular-nums">
                        {formatIdNumber(m.total)}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ChapterNav />

      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <Chapter1Basics />
        <SectionReveal><Chapter2Members /></SectionReveal>
        <SectionReveal><Chapter3Romance /></SectionReveal>
        <SectionReveal><Chapter4WordCloud /></SectionReveal>
        <SectionReveal><Chapter5Friendship /></SectionReveal>
        <SectionReveal><Chapter6Eras /></SectionReveal>
        <SectionReveal><Chapter7Conclusion /></SectionReveal>
      </div>
    </div>
  );
}
