const LOCAL_SLIDE_KEY = "rei_ph_deck_active_slide_v1";

function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !anonKey) return null;
  return { url: url.replace(/\/+$/, ""), anonKey };
}

export async function publishActiveSlide(slideNum: number): Promise<void> {
  const clamped = Math.max(1, Math.min(9, Math.floor(slideNum)));

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(LOCAL_SLIDE_KEY, String(clamped));
    } catch {
      // Ignore storage errors
    }
  }

  const cfg = getSupabaseConfig();
  if (!cfg) return;

  try {
    await fetch(`${cfg.url}/rest/v1/deck_state?on_conflict=id`, {
      method: "POST",
      headers: {
        apikey: cfg.anonKey,
        Authorization: `Bearer ${cfg.anonKey}`,
        "Content-Type": "application/json",
        Prefer: "resolution=merge-duplicates",
      },
      body: JSON.stringify({
        id: "main",
        current_slide: clamped,
        updated_at: new Date().toISOString(),
      }),
    });
  } catch {
    // Ignore transient network errors
  }
}

export async function fetchActiveSlide(): Promise<number | null> {
  const cfg = getSupabaseConfig();
  if (cfg) {
    try {
      const res = await fetch(
        `${cfg.url}/rest/v1/deck_state?id=eq.main&select=current_slide`,
        {
          headers: {
            apikey: cfg.anonKey,
            Authorization: `Bearer ${cfg.anonKey}`,
          },
          cache: "no-store",
        }
      );
      if (res.ok) {
        const rows = (await res.json()) as Array<{ current_slide?: number }>;
        const num = rows?.[0]?.current_slide;
        if (typeof num === "number" && num >= 1 && num <= 9) {
          return num;
        }
      }
    } catch {
      // Fall back to localStorage
    }
  }

  if (typeof window !== "undefined") {
    try {
      const raw = window.localStorage.getItem(LOCAL_SLIDE_KEY);
      if (raw) {
        const num = Number(raw);
        if (num >= 1 && num <= 9) return num;
      }
    } catch {
      // Ignore storage errors
    }
  }

  return null;
}
