import rawData from "@/data/report-data.json";

export interface HourlyPoint {
  hour: string;
  hourShort: string;
  y2024: number;
  y2025: number;
  y2026: number;
  pct2024: number;
  pct2025: number;
  pct2026: number;
  groupPct: number;
}

export interface WeekdayRow {
  day: string;
  dayShort: string;
  hours: number[];
  total: number;
}

export interface TopicRate {
  topic: string;
  rate: number;
}

export interface TopicYearPoint {
  topic: string;
  y2024: number;
  y2025: number;
  y2026: number;
}

export interface NmfCluster {
  id: number;
  title: string;
  desc: string;
  pct: number;
  sessions: number;
  y2024: number;
  y2025: number;
  y2026: number;
  keywords: string[];
}

export interface WordCount {
  word: string;
  count: number;
}

export interface WordZ extends WordCount {
  z: number;
}

export interface EmojiCount {
  emoji: string;
  count: number;
}

export interface NetworkNode {
  id: string;
  shortName: string;
  slug: string;
  rank: number;
  total: number;
  communityId: number;
  x: number;
  y: number;
  pagerank: number;
  betweenness: number;
  weightedDegree: number;
}

export interface NetworkEdge {
  u: string;
  v: string;
  weight: number;
}

export interface BestDuo {
  rank: number;
  u: string;
  v: string;
  uSlug: string;
  vSlug: string;
  pair: string;
  weight: number;
  note: string;
}

export interface MentionEntry {
  name: string;
  slug: string;
  received: number;
  sent: number;
}

export interface MonthlyPoint {
  ym: string;
  label: string;
  total: number;
  activeUsers: number;
  era: string;
  sekolahKuliah: number;
  gamingUmum: number;
  olahragaGym: number;
  gachaDuit: number;
  umpatan: number;
}

export interface EraItem {
  num: string;
  period: string;
  title: string;
  summary: string;
  highlight: string;
}

export interface RomanceSummaryItem {
  category: string;
  count: number;
  pct: number;
  members: string;
  key: string;
}

export interface RomanceEntry {
  name: string;
  slug: string;
  status: string;
  summary: string;
  proof: string;
}

export interface RomanceGroup {
  key: string;
  category: string;
  items: RomanceEntry[];
}

export interface HallOfFameItem {
  category: string;
  winner: string;
  slug: string;
  stat: string;
}

export interface MemberHourlyPoint {
  hour: string;
  hourShort: string;
  count: number;
  memberPct: number;
  groupPct: number;
}

export interface MemberBestie {
  name: string;
  slug: string;
  count: number;
  pctOfUser: number;
}

export interface MemberQuote {
  date: string;
  text: string;
}

export interface MemberProfile {
  rank: number;
  name: string;
  shortName: string;
  slug: string;
  initials: string;
  total: number;
  altMsgs: number;
  pctGroup: number;
  firstDt: string;
  lastDt: string;
  activeDays: number;
  msgsPerActiveDay: number;
  years: { "2024": number; "2025": number; "2026": number };
  peakHour: number;
  nightPct: number;
  morningPct: number;
  afternoonPct: number;
  eveningPct: number;
  avgWords: number;
  avgBurst: number;
  maxBurst: number;
  mediaPct: number;
  deletedPct: number;
  deletedCount: number;
  editedPct: number;
  questionPct: number;
  starters: number;
  starterRate: number;
  killers: number;
  killerRate: number;
  medianReplySec: number;
  metaAiCalls: number;
  javaneseRate: number;
  englishRate: number;
  profanityRate: number;
  laughWkwkRate: number;
  laughHahaRate: number;
  topEmojis: EmojiCount[];
  distinctiveWords: WordZ[];
  wordcloudTop: { word: string; weight: number }[];
  topBesties: MemberBestie[];
  mentionsSent: number;
  mentionsRecv: number;
  topMentionsSent: { name: string; count: number; slug: string }[];
  admin: { kicks: number; adds: number; pins: number; was_kicked: number };
  communityId: number;
  circleLabel: string;
  romanceTag: string;
  campusGroup: string;
  hourlySeries: MemberHourlyPoint[];
  quarterlySeries: { quarter: string; count: number }[];
  topicSeries: TopicRate[];
  topTopics3: TopicRate[];
  dnaSeries: { dimension: string; score: number }[];
  pdfUrl: string;
  wordcloudImg: string;
  dossier: {
    archetype: string;
    tagline: string;
    tier: string;
    peminatanSma: string;
    kampus2026: string;
    summary3p: string;
    personalPortrait: string;
    crushNote: string;
    quotes: MemberQuote[];
    roasts: string[];
    recs: string[];
  };
}

export interface ReportData {
  meta: {
    chatName: string;
    totalMessages: number;
    humanMessages: number;
    botMessages: number;
    cameoMessages: number;
    totalSystemEvents: number;
    dateStart: string;
    dateEnd: string;
    activeDays: number;
    avgMsgsPerDay: number;
    mediaPct: number;
    deletedPct: number;
    editedPct: number;
    topBusiestDays: { date: string; count: number }[];
    mainPdfUrl: string;
  };
  bots: {
    "Meta AI": {
      total: number;
      avg_words: number;
      deleted_pct: number;
      top_callers: [string, number][];
      years: Record<string, number>;
    };
    SawitAI: {
      total: number;
      avg_words: number;
      years: Record<string, number>;
    };
  };
  hourlyByYear: HourlyPoint[];
  weekdayHeatmap: WeekdayRow[];
  overallTopics: TopicRate[];
  topicTrendByYear: TopicYearPoint[];
  nmfClusters: NmfCluster[];
  words: {
    overallTop: WordCount[];
    byYearTop: { "2024": WordCount[]; "2025": WordCount[]; "2026": WordCount[] };
    byYearDistinctive: { "2024": WordZ[]; "2025": WordZ[]; "2026": WordZ[] };
    topEmojisGroup: EmojiCount[];
  };
  network: {
    nodes: NetworkNode[];
    edges: NetworkEdge[];
    topDuos: BestDuo[];
    top16Names: string[];
    matrix16: number[][];
    mentionTop12: MentionEntry[];
  };
  monthlySeries: MonthlyPoint[];
  eras: EraItem[];
  peminatanSma: { label: string; count: number }[];
  kampus2026: { label: string; count: number }[];
  romanceSummary: RomanceSummaryItem[];
  romanceDossier: RomanceGroup[];
  hallOfFame: HallOfFameItem[];
  members: MemberProfile[];
}

export const reportData = rawData as unknown as ReportData;

const memberBySlugMap = new Map<string, MemberProfile>(
  reportData.members.map((m) => [m.slug, m])
);

export function getMemberBySlug(slug: string): MemberProfile | undefined {
  return memberBySlugMap.get(slug);
}

export function getAdjacentMembers(slug: string): {
  prev: MemberProfile | null;
  next: MemberProfile | null;
} {
  const idx = reportData.members.findIndex((m) => m.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? reportData.members[idx - 1] : null,
    next: idx < reportData.members.length - 1 ? reportData.members[idx + 1] : null,
  };
}

export function formatIdNumber(n: number): string {
  return new Intl.NumberFormat("id-ID").format(n);
}

export function formatIdDecimal(n: number, digits = 1): string {
  return new Intl.NumberFormat("id-ID", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(n);
}
