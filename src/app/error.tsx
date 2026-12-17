"use client";

import * as React from "react";
import Link from "next/link";
import { WarningCircleIcon, ArrowCounterClockwiseIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center space-y-5">
      <div className="mx-auto flex size-12 items-center justify-center rounded-md border border-destructive/30 bg-destructive/10 text-destructive">
        <WarningCircleIcon className="size-6" aria-hidden="true" />
      </div>
      <div className="space-y-2">
        <h1 className="font-heading text-2xl font-bold tracking-tight">
          Gagal Memuat Data Laporan
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Terjadi kendala saat merender halaman ini. Kamu bisa mencoba muat ulang atau kembali ke beranda laporan utama.
        </p>
        {error?.message ? (
          <p className="font-mono text-xs text-muted-foreground bg-muted px-3 py-2 rounded-sm">
            {error.message}
          </p>
        ) : null}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button onClick={reset}>
          <ArrowCounterClockwiseIcon className="size-4" aria-hidden="true" />
          Coba Muat Ulang
        </Button>
        <Link
          href="/"
          className="inline-flex h-9 items-center justify-center rounded-md border border-border px-4 text-sm font-medium hover:bg-muted transition-colors"
        >
          Kembali ke Laporan Utama
        </Link>
      </div>
    </div>
  );
}
