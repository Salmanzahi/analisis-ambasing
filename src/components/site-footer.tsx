import Link from "next/link";
import { reportData, formatIdNumber } from "@/lib/report-data";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card/60 mt-16">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="font-heading text-sm font-bold tracking-tight text-foreground">
            Arsip Analisis Perserikatan Ambassing (2024-2026)
          </p>
          <p className="text-xs text-muted-foreground max-w-xl leading-relaxed">
            Sumber data: {formatIdNumber(reportData.meta.totalMessages)} pesan WhatsApp (11 Okt 2024 sampai 17 Des 2026), 25 anggota manusia, 2 bot AI (Meta AI &amp; SawitAI), dan {reportData.meta.totalSystemEvents} event sistem. Seluruh angka berasal langsung dari ekspor chat terverifikasi.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
          <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
            Laporan Utama
          </Link>
          <Link href="/rapor" className="text-muted-foreground hover:text-foreground transition-colors">
            25 Rapor Personal
          </Link>
          <a
            href={reportData.meta.mainPdfUrl}
            download
            className="text-primary hover:underline font-semibold"
          >
            Unduh PDF Lengkap
          </a>
        </div>
      </div>
    </footer>
  );
}
