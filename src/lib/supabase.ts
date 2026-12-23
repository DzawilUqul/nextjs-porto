// ============================================================
// Supabase (PostgREST) communication, server only.
// Content is stored as keyed JSON documents in a `content` table:
//
//   create table content (
//     key        text primary key,
//     data       jsonb not null,
//     updated_at timestamptz default now()
//   );
// ============================================================

/** Cache tag for everything the public site reads. Cleared on save. */
export const CONTENT_TAG = "content";
const REVALIDATE_SECONDS = 300;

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

/**
 * Read one content document. Returns `null` only when the document does not
 * exist, and throws when the read fails. The admin relies on the difference:
 * a failed read shown as "empty" could be saved over the real content.
 */
export async function readContentSection<T = unknown>(
  key: string,
  { cached = false }: { cached?: boolean } = {}
): Promise<T | null> {
  if (!isSupabaseConfigured()) return null;

  const { url } = supabaseEnv();
  const res = await fetch(
    `${url}/rest/v1/content?select=data&key=eq.${encodeURIComponent(key)}&limit=1`,
    {
      headers: headers(),
      ...(cached
        ? { next: { tags: [CONTENT_TAG], revalidate: REVALIDATE_SECONDS } }
        : { cache: "no-store" as const }),
    }
  );

  if (!res.ok) throw new Error(`[Supabase] read failed for "${key}" (${res.status})`);

  const rows = (await res.json()) as { data: T }[];
  return rows[0]?.data ?? null;
}

/** Insert or update a document by its primary key. */
export async function writeContentSection(key: string, data: unknown): Promise<void> {
  if (!isSupabaseConfigured()) {
    throw new Error("Supabase is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.");
  }

  const { url } = supabaseEnv();
  const res = await fetch(`${url}/rest/v1/content?on_conflict=key`, {
    method: "POST",
    headers: {
      ...headers(),
      Prefer: "resolution=merge-duplicates,return=minimal",
    },
    body: JSON.stringify({ key, data }),
    cache: "no-store",
  });

  if (!res.ok) throw new Error(`[Supabase] write failed for "${key}" (${res.status})`);
}
