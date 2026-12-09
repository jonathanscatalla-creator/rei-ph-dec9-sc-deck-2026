export interface ActiveParticipant {
  session_id: string;
  nickname: string;
  organization: string;
  last_seen: string;
}

const LOCAL_PARTICIPANTS_KEY = "rei_ph_deck_participants_v1";
const ACTIVE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes

function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !anonKey) return null;
  return { url: url.replace(/\/+$/, ""), anonKey };
}

function readLocalParticipants(): ActiveParticipant[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_PARTICIPANTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalParticipants(list: ActiveParticipant[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LOCAL_PARTICIPANTS_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage quota errors
  }
}

export async function upsertParticipantPresence(input: {
  sessionId: string;
  nickname: string;
  organization: string;
}): Promise<void> {
  const record: ActiveParticipant = {
    session_id: input.sessionId,
    nickname: input.nickname.trim(),
    organization: input.organization,
    last_seen: new Date().toISOString(),
  };

  const cfg = getSupabaseConfig();
  if (cfg) {
    try {
      const res = await fetch(
        `${cfg.url}/rest/v1/deck_participants?on_conflict=session_id`,
        {
          method: "POST",
          headers: {
            apikey: cfg.anonKey,
            Authorization: `Bearer ${cfg.anonKey}`,
            "Content-Type": "application/json",
            Prefer: "resolution=merge-duplicates",
          },
          body: JSON.stringify(record),
        }
      );
      if (res.ok) return;
    } catch {
      // Fall through to localStorage fallback
    }
  }

  const existing = readLocalParticipants().filter(
    (p) => p.session_id !== record.session_id
  );
  writeLocalParticipants([record, ...existing]);
}

export async function fetchActiveParticipants(): Promise<ActiveParticipant[]> {
  const cutoffIso = new Date(Date.now() - ACTIVE_WINDOW_MS).toISOString();
  const cfg = getSupabaseConfig();
  if (cfg) {
    try {
      const res = await fetch(
        `${cfg.url}/rest/v1/deck_participants?last_seen=gte.${encodeURIComponent(
          cutoffIso
        )}&order=organization.asc,nickname.asc`,
        {
          headers: {
            apikey: cfg.anonKey,
            Authorization: `Bearer ${cfg.anonKey}`,
          },
          cache: "no-store",
        }
      );
      if (res.ok) {
        const data = (await res.json()) as ActiveParticipant[];
        return Array.isArray(data) ? data : [];
      }
    } catch {
      // Fallback to localStorage
    }
  }

  const cutoffMs = Date.now() - ACTIVE_WINDOW_MS;
  return readLocalParticipants()
    .filter((p) => new Date(p.last_seen).getTime() >= cutoffMs)
    .sort((a, b) =>
      a.organization.localeCompare(b.organization) ||
      a.nickname.localeCompare(b.nickname)
    );
}
