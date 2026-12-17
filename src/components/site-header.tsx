"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  SunIcon,
  MoonIcon,
  ListIcon,
  FilePdfIcon,
  UsersThreeIcon,
  BookOpenTextIcon,
} from "@phosphor-icons/react";
import { reportData } from "@/lib/report-data";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { MemberCompareDialog } from "@/components/member-compare-dialog";

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const currentSlug = pathname.startsWith("/rapor/")
    ? pathname.replace("/rapor/", "").split("/")[0]
    : "";

  const isMainActive = pathname === "/";
  const isRaporActive = pathname.startsWith("/rapor");

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <header className="sticky top-0 z-40 h-16 w-full border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-full max-w-[1360px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6 min-w-0">
          <Link
            href="/"
            className="flex items-baseline gap-2.5 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring rounded-xs"
          >
            <span className="font-heading text-base sm:text-lg font-extrabold tracking-tight text-foreground">
              AMBASSING
            </span>
            <span className="hidden sm:inline font-mono text-[11px] font-medium text-primary tabular-nums">
              EDISI 2024-2026
            </span>
          </Link>

          <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-1">
            <Link
              href="/"
              className={`relative px-3 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                isMainActive
                  ? "text-foreground bg-muted font-semibold"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
              }`}
            >
              Laporan Utama
              {isMainActive ? (
                <span
                  className="absolute inset-x-3 -bottom-[13px] h-0.5 bg-primary"
                  aria-hidden="true"
                />
              ) : null}
            </Link>
            <Link
              href="/rapor"
              className={`relative px-3 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                isRaporActive
                  ? "text-foreground bg-muted font-semibold"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
              }`}
            >
              Rapor Personal (25)
              {isRaporActive ? (
                <span
                  className="absolute inset-x-3 -bottom-[13px] h-0.5 bg-primary"
                  aria-hidden="true"
                />
              ) : null}
            </Link>
          </nav>
        </div>

        <div className="hidden lg:flex items-center gap-2.5">
          <Select
            value={currentSlug || undefined}
            onValueChange={(val) => {
              if (val) router.push(`/rapor/${val}`);
            }}
          >
            <SelectTrigger
              aria-label="Lompat cepat ke rapor personal anggota"
              className="w-[195px] h-8 text-xs bg-card"
            >
              <SelectValue placeholder="Pilih Rapor Anggota...">
                {currentSlug
                  ? reportData.members.find((m) => m.slug === currentSlug)?.name
                  : "Pilih Rapor Anggota..."}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {reportData.members.map((m) => (
                <SelectItem key={m.slug} value={m.slug}>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    #{String(m.rank).padStart(2, "0")}
                  </span>
                  <span>{m.name}</span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <MemberCompareDialog triggerLabel="Adu Statistik" />

          <a
            href={reportData.meta.mainPdfUrl}
            download
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-card px-3 text-xs font-medium text-foreground hover:bg-muted transition-colors whitespace-nowrap"
          >
            <FilePdfIcon className="size-4 text-primary" aria-hidden="true" />
            <span>PDF Utama</span>
          </a>

          <Button
            variant="outline"
            size="icon-sm"
            onClick={toggleTheme}
            aria-label={
              mounted && resolvedTheme === "dark"
                ? "Ubah ke mode terang"
                : "Ubah ke mode gelap"
            }
            title={
              mounted && resolvedTheme === "dark"
                ? "Ubah ke mode terang"
                : "Ubah ke mode gelap"
            }
          >
            {mounted && resolvedTheme === "dark" ? (
              <SunIcon className="size-4" aria-hidden="true" />
            ) : (
              <MoonIcon className="size-4" aria-hidden="true" />
            )}
          </Button>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            className="size-11"
            onClick={toggleTheme}
            aria-label={
              mounted && resolvedTheme === "dark"
                ? "Ubah ke mode terang"
                : "Ubah ke mode gelap"
            }
          >
            {mounted && resolvedTheme === "dark" ? (
              <SunIcon className="size-5" aria-hidden="true" />
            ) : (
              <MoonIcon className="size-5" aria-hidden="true" />
            )}
          </Button>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  className="size-11"
                  aria-label="Buka menu navigasi"
                >
                  <ListIcon className="size-5" aria-hidden="true" />
                </Button>
              }
            />
            <SheetContent side="right" className="w-[300px] sm:w-[340px] p-0 flex flex-col">
              <SheetHeader className="border-b border-border px-5 py-4">
                <SheetTitle className="font-heading text-base font-bold">
                  Perserikatan Ambassing
                </SheetTitle>
              </SheetHeader>
              <div className="flex-1 overflow-y-auto p-5 space-y-6">
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-muted-foreground px-2">Halaman</p>
                  <Link
                    href="/"
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-11 items-center gap-2.5 rounded-md px-3 text-sm font-medium ${
                      isMainActive ? "bg-primary text-primary-foreground" : "hover:bg-muted"
                    }`}
                  >
                    <BookOpenTextIcon className="size-4" aria-hidden="true" />
                    Laporan Utama (7 Bab)
                  </Link>
                  <Link
                    href="/rapor"
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-11 items-center gap-2.5 rounded-md px-3 text-sm font-medium ${
                      isRaporActive ? "bg-primary text-primary-foreground" : "hover:bg-muted"
                    }`}
                  >
                    <UsersThreeIcon className="size-4" aria-hidden="true" />
                    Direktori 25 Rapor Personal
                  </Link>
                  <a
                    href={reportData.meta.mainPdfUrl}
                    download
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-11 items-center gap-2.5 rounded-md px-3 text-sm font-medium hover:bg-muted"
                  >
                    <FilePdfIcon className="size-4 text-primary" aria-hidden="true" />
                    Unduh PDF Utama (26 Hal.)
                  </a>
                </div>

                <div className="pt-2 border-t border-border space-y-2">
                  <p className="text-xs font-semibold text-muted-foreground px-2">
                    Lompat ke Rapor Anggota
                  </p>
                  <div className="grid grid-cols-1 gap-1 max-h-[340px] overflow-y-auto pr-1">
                    {reportData.members.map((m) => (
                      <Link
                        key={m.slug}
                        href={`/rapor/${m.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className={`flex min-h-10 items-center justify-between rounded-md px-3 text-sm ${
                          currentSlug === m.slug
                            ? "bg-accent text-accent-foreground font-semibold"
                            : "hover:bg-muted"
                        }`}
                      >
                        <span>
                          <span className="font-mono text-xs text-muted-foreground mr-2">
                            #{String(m.rank).padStart(2, "0")}
                          </span>
                          {m.name}
                        </span>
                        <span className="font-mono text-xs text-muted-foreground tabular-nums">
                          {m.total.toLocaleString("id-ID")}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
