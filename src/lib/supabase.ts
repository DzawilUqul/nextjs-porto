// ============================================================
// Supabase (PostgREST) communication — server only.
// Content is stored as keyed JSON documents in a `content` table:
//
//   create table content (
//     key        text primary key,
//     data       jsonb not null,
//     updated_at timestamptz default now()
//   );
// ============================================================

function supabaseEnv() {
  return {
    url: process.env.SUPABASE_URL,
    key: process.env.SUPABASE_SERVICE_ROLE_KEY,
  };
}

export function isSupabaseConfigured(): boolean {
  const { url, key } = supabaseEnv();
  return Boolean(url && key);
}

function headers(): Record<string, string> {
  const { key } = supabaseEnv();
  return {
    apikey: key as string,
    Authorization: `Bearer ${key}`,
    "Content-Type": "application/json",
  };
}

/** Read a single content document by key. Returns `null` if missing. */
export async function readContentSection<T = unknown>(key: string): Promise<T | null> {
  if (!isSupabaseConfigured()) return null;

  const { url: supabaseUrl } = supabaseEnv();
  const url = `${supabaseUrl}/rest/v1/content?select=data&key=eq.${encodeURIComponent(key)}&limit=1`;
  const res = await fetch(url, {
    headers: headers(),
    cache: "no-store",
  });

  if (!res.ok) {
    console.error(`[content] read "${key}" failed:`, res.status, await res.text());
    return null;
  }

  const rows = (await res.json()) as { data: T }[];
  return rows[0]?.data ?? null;
}

/** Insert or update a document by its primary key. */
export async function writeContentSection(key: string, data: unknown): Promise<void> {
  if (!isSupabaseConfigured()) {
    throw new Error("Supabase is not configured — set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY");
  }

  const { url: supabaseUrl } = supabaseEnv();
  const res = await fetch(`${supabaseUrl}/rest/v1/content?on_conflict=key`, {
    method: "POST",
    headers: {
      ...headers(),
      Prefer: "resolution=merge-duplicates,return=minimal",
    },
    body: JSON.stringify({ key, data }),
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`[Supabase] write failed for "${key}" (${res.status})`);
  }
}