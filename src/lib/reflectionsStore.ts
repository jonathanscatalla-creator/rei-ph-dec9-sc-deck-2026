export interface ReflectionEntry {
  id: string;
  card_key: string;
  nickname: string;
  organization: string;
  content: string;
  created_at: string;
}

const LOCAL_STORAGE_KEY = "rei_ph_deck_reflections_v1";

function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !anonKey) return null;
  return { url: url.replace(/\/+$/, ""), anonKey };
}

function readLocalReflections(): ReflectionEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalReflections(entries: ReflectionEntry[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage quota errors
  }
}

export async function fetchReflectionsForCard(
  cardKey: string
): Promise<ReflectionEntry[]> {
  const cfg = getSupabaseConfig();
  if (cfg) {
    try {
      const res = await fetch(
        `${cfg.url}/rest/v1/deck_reflections?card_key=eq.${encodeURIComponent(
          cardKey
        )}&order=created_at.desc`,
        {
          headers: {
            apikey: cfg.anonKey,
            Authorization: `Bearer ${cfg.anonKey}`,
          },
          cache: "no-store",
        }
      );
      if (res.ok) {
        const data = (await res.json()) as ReflectionEntry[];
        return Array.isArray(data) ? data : [];
      }
    } catch {
      // Fallback to localStorage if offline
    }
  }
  return readLocalReflections()
    .filter((r) => r.card_key === cardKey)
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
}

export async function submitReflection(input: {
  cardKey: string;
  nickname: string;
  organization: string;
  content: string;
}): Promise<ReflectionEntry> {
  const entry: ReflectionEntry = {
    id:
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    card_key: input.cardKey,
    nickname: input.nickname.trim(),
    organization: input.organization,
    content: input.content.trim(),
    created_at: new Date().toISOString(),
  };

  const cfg = getSupabaseConfig();
  if (cfg) {
    try {
      const res = await fetch(`${cfg.url}/rest/v1/deck_reflections`, {
        method: "POST",
        headers: {
          apikey: cfg.anonKey,
          Authorization: `Bearer ${cfg.anonKey}`,
          "Content-Type": "application/json",
          Prefer: "return=representation",
        },
        body: JSON.stringify({
          card_key: entry.card_key,
          nickname: entry.nickname,
          organization: entry.organization,
          content: entry.content,
        }),
      });
      if (res.ok) {
        const rows = (await res.json()) as ReflectionEntry[];
        if (Array.isArray(rows) && rows[0]) {
          return rows[0];
        }
      }
    } catch {
      // Fall through to localStorage fallback
    }
  }

  const existing = readLocalReflections();
  writeLocalReflections([entry, ...existing]);
  return entry;
}

export async function fetchAllReflections(): Promise<ReflectionEntry[]> {
  const cfg = getSupabaseConfig();
  if (cfg) {
    try {
      const res = await fetch(
        `${cfg.url}/rest/v1/deck_reflections?order=created_at.asc`,
        {
          headers: {
            apikey: cfg.anonKey,
            Authorization: `Bearer ${cfg.anonKey}`,
          },
          cache: "no-store",
        }
      );
      if (res.ok) {
        const data = (await res.json()) as ReflectionEntry[];
        return Array.isArray(data) ? data : [];
      }
    } catch {
      // Fallback to localStorage if offline
    }
  }
  return readLocalReflections().sort(
    (a, b) =>
      new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
  );
}

function escapeCsvCell(value: string): string {
  const safe = String(value ?? "");
  if (/[",\r\n]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}

export function exportReflectionsToCsv(
  entries: ReflectionEntry[],
  cardTitles: Record<string, string>
) {
  const headers = [
    "Slide",
    "Card Key",
    "Prompt / Tile",
    "Nickname",
    "Organization",
    "Reflection",
    "Submitted At",
  ];

  const rows = entries.map((e) => {
    const slideNum = e.card_key.startsWith("s5-")
      ? "Slide 5 (H1 Baseline)"
      : e.card_key.startsWith("s7-")
        ? "Slide 7 (7-Org 2030 Puzzle)"
        : e.card_key;
    return [
      slideNum,
      e.card_key,
      cardTitles[e.card_key] ?? e.card_key,
      e.nickname,
      e.organization,
      e.content,
      e.created_at,
    ]
      .map(escapeCsvCell)
      .join(",");
  });

  const csvContent = "\uFEFF" + [headers.join(","), ...rows].join("\r\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const dateStamp = new Date().toISOString().slice(0, 10);
  const link = document.createElement("a");
  link.href = url;
  link.download = `rei-ph-dec9-reflections-${dateStamp}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

