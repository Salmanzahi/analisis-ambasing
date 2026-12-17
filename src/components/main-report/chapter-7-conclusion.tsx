import Link from "next/link";
import { FilePdfIcon, UsersThreeIcon, TrophyIcon } from "@phosphor-icons/react/dist/ssr";
import { reportData } from "@/lib/report-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const THESES = [
  {
    num: "01",
    title: "Berhasil Lulus SMA Tanpa Mati Suri",
    body: "Berbeda dari mayoritas grup sekolah yang sepi setelah kelulusan, Perserikatan Ambassing berevolusi mulus menjadi jaringan maba lintas 6 kampus besar Surabaya. Saat veteran 2024-2025 seperti Risky dan Rangga melambat, gelombang baru (Nopal, Kemal, Udin, Jesen, Kevan, Dannies, Salman) mengambil alih estafet traffic 2026.",
  },
  {
    num: "02",
    title: "Pergeseran Gaya Hidup yang Terukur Tajam",
    body: "Data NMF membuktikan pergeseran nyata: sesi Gaming Hardcore & Gacha turun dari 35,1% (2025) menjadi 11,0% (2026), sementara sesi Tugas, UTBK & Kuliah melonjak dari 7,7% ke 27,9% dan sesi Gym & Nongkrong IRL meledak 6x lipat (2,0% menjadi 12,0%).",
  },
  {
    num: "03",
    title: "Dua Poros Sosial yang Tetap Menyatu",
    body: "Algoritma jejaring mendeteksi 2 komunitas alami (Poros Gamer/XII-5 dan Poros Gym/XII-6/Kampus), tetapi keduanya saling mengunci berkat penghubung tengah seperti Rasya (1.229 mention), Moreo (344 starter), Evan, dan Nopal.",
  },
  {
    num: "04",
    title: "Bahasa Kasar di Permukaan, Solidaritas Nyata di Belakang",
    body: "Di permukaan grup ini penuh umpatan Suroboyoan, brainrot, dan aturan bercanda anti-pacaran; tetapi di balik layar penuh solidaritas nyata: saling kirim kunci PAS, doa berantai UTBK Day 1-4, saling dukung pas gagal SNBP/SNBT, sampai bikin daftar santunan anak yatim.",
  },
  {
    num: "05",
    title: "Dominasi Status Solo (Dengan Beberapa Pelanggar Diam-Diam)",
    body: "Dari 25 anggota, mayoritas masih aman di kubu solo atau waifu 2D. Hanya Marko dan Udin yang paling kuat jejak asmaranya, diikuti barisan crush dan gamon (Evan, Sandi, Rangga, Akmal, Abyan).",
  },
];

export function Chapter7Conclusion() {
  return (
    <section id="bab-7" className="scroll-mt-32 py-14 space-y-12">
      {/* Chapter Header */}
      <div className="border-t-2 border-foreground pt-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-baseline">
        <div className="lg:col-span-2">
          <span className="font-mono text-4xl sm:text-5xl font-semibold text-primary tabular-nums">
            07
          </span>
        </div>
        <div className="lg:col-span-10 space-y-2">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight">
            Kesimpulan Besar &amp; Hall of Fame Awards
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-3xl leading-relaxed">
            Intisari perjalanan Perserikatan Ambassing selama 27 bulan, 15 penghargaan Hall of Fame berbasis angka, serta pintu masuk ke 25 Rapor Personal.
          </p>
        </div>
      </div>

      {/* Asymmetric 5-Thesis Magazine Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 lg:sticky lg:top-32 space-y-3">
          <h3 className="font-heading text-xl font-bold tracking-tight">
            Lima Temuan Inti DNA Perserikatan Ambassing
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Ringkasan eksekutif dari 187.735 pesan yang memotret cara satu geng SMA Surabaya bertumbuh bersama menuju fase kuliah dan kerja.
          </p>
        </div>

        <div className="lg:col-span-8 divide-y divide-border border-y border-border">
          {THESES.map((t) => (
            <div key={t.num} className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4">
              <div className="sm:col-span-1 font-mono text-sm font-semibold text-primary">
                {t.num}
              </div>
              <div className="sm:col-span-11 space-y-1.5">
                <h4 className="font-heading text-base font-bold text-foreground">
                  {t.title}
                </h4>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {t.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hall of Fame Table */}
      <Card>
        <CardHeader className="border-b border-border pb-4 flex flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <TrophyIcon className="size-5 text-primary" aria-hidden="true" />
            <CardTitle className="text-base sm:text-lg font-bold">
              Hall of Fame: 15 Rekor Perserikatan Ambassing (2024-2026)
            </CardTitle>
          </div>
          <Badge variant="outline" className="font-mono text-xs hidden sm:inline-flex">
            Klik pemenang untuk rapor
          </Badge>
        </CardHeader>
        <CardContent className="p-0 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="min-w-[230px]">Kategori Penghargaan</TableHead>
                <TableHead className="min-w-[140px]">Pemenang</TableHead>
                <TableHead className="min-w-[280px]">Bukti Data Kunci</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reportData.hallOfFame.map((award) => (
                <TableRow key={award.category}>
                  <TableCell className="font-semibold text-foreground">
                    {award.category}
                  </TableCell>
                  <TableCell>
                    {award.slug ? (
                      <Link
                        href={`/rapor/${award.slug}`}
                        className="inline-flex items-center rounded-sm bg-accent px-2.5 py-1 text-xs font-semibold text-accent-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        {award.winner}
                      </Link>
                    ) : (
                      <Badge variant="secondary">{award.winner}</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-xs sm:text-sm text-muted-foreground">
                    {award.stat}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Closing Action Strip */}
      <div className="rounded-md border border-border bg-card p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-2xl">
          <h3 className="font-heading text-xl font-bold tracking-tight">
            Siap Membaca Rapor Personal Masing-Masing?
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Buka halaman Rapor Personal untuk melihat Radar DNA, jam tidur pribadi, word cloud khas, 5 bestie terdekat, roasting tajam berbasis data, dan saran konkret untuk tiap anggota.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            href="/rapor"
            className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            <UsersThreeIcon className="size-4" aria-hidden="true" />
            Buka 25 Rapor Personal
          </Link>
          <a
            href={reportData.meta.mainPdfUrl}
            download
            className="inline-flex h-11 items-center gap-2 rounded-md border border-border bg-background px-5 text-sm font-medium text-foreground hover:bg-muted transition-colors"
          >
            <FilePdfIcon className="size-4 text-primary" aria-hidden="true" />
            Unduh PDF 26 Halaman
          </a>
        </div>
      </div>
    </section>
  );
}
