import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center space-y-5">
      <p className="font-mono text-xs font-semibold text-primary">404 / ARSIP TIDAK DITEMUKAN</p>
      <h1 className="font-heading text-3xl font-bold tracking-tight">
        Halaman atau Rapor Anggota Tidak Ditemukan
      </h1>
      <p className="text-sm text-muted-foreground leading-relaxed">
        Tautan yang kamu buka tidak cocok dengan salah satu dari 25 anggota manusia di arsip Perserikatan Ambassing (2024-2026).
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          href="/"
          className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
        >
          Buka Laporan Utama
        </Link>
        <Link
          href="/rapor"
          className="inline-flex h-10 items-center justify-center rounded-md border border-border px-5 text-sm font-medium hover:bg-muted transition-colors"
        >
          Lihat 25 Rapor Personal
        </Link>
      </div>
    </div>
  );
}
