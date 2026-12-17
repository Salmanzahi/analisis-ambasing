import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { reportData, getMemberBySlug, getAdjacentMembers } from "@/lib/report-data";
import { RaporPersonalView } from "@/components/rapor/rapor-personal-view";

export function generateStaticParams() {
  return reportData.members.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const member = getMemberBySlug(slug);
  if (!member) {
    return { title: "Anggota Tidak Ditemukan | Perserikatan Ambassing" };
  }
  return {
    title: `Rapor Personal #${String(member.rank).padStart(2, "0")} ${member.name} | Perserikatan Ambassing`,
    description: `${member.dossier.archetype}: ${member.dossier.tagline}`,
  };
}

export default async function MemberRaporPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const member = getMemberBySlug(slug);
  if (!member) notFound();

  const { prev, next } = getAdjacentMembers(slug);

  return (
    <RaporPersonalView
      member={member}
      prevMember={prev}
      nextMember={next}
    />
  );
}
