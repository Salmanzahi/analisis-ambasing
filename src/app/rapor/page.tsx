import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftIcon } from "@phosphor-icons/react/dist/ssr";
import { RaporDirectory } from "@/components/rapor/rapor-directory";

export const metadata: Metadata = {
  title: "Direktori 25 Rapor Personal | Perserikatan Ambassing",
  description:
    "Pilih anggota Perserikatan Ambassing untuk membaca rapor analisis personal interaktif, radar DNA, jam aktif pribadi, word cloud, roasting, dan rekomendasi.",
};

export default function RaporHubPage() {
  return (
    <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="space-y-3 border-b border-border pb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeftIcon className="size-3.5" aria-hidden="true" />
          Kembali ke Laporan Utama (7 Bab)
        </Link>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h1 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight">
              Rapor Personal 25 Anggota
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
              Setiap anggota mendapat profil mendetil berbahasa personal: Radar DNA persentil, jam aktif vs grup, tren kuartal, word cloud khas, 5 bestie terdekat, catatan crush, roasting tajam berbasis angka, dan saran konkret.
            </p>
          </div>
          <div className="font-mono text-xs text-muted-foreground shrink-0">
            25 Anggota Manusia (&gt;=100 pesan)
          </div>
        </div>
      </div>

      <RaporDirectory />
    </div>
  );
}
