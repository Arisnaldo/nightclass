import { AuthClient } from "./vendor/auth.js";
const base = "https://exysnvjlcjtfzsukxlgr.supabase.co";
const key = "sb_publishable_lOgEz-GRSZGE5Bl_JLArxQ_jQ8vX0yL";
export const auth = new AuthClient({
  url: base + "/auth/v1",
  headers: { apikey: key },
  storageKey: "nc-test-auth",
  flowType: "pkce",
  detectSessionInUrl: location.pathname.endsWith("/premium.html"),
  persistSession: true,
  autoRefreshToken: true,
});
export const profileKey = (uid) => "nightclass-test:" + uid;
export const selected = "nc-test-active";
export function readLocal(k) {
  try {
    return JSON.parse(localStorage.getItem(k)) || {};
  } catch {
    return {};
  }
}
export async function account() {
  const { data, error } = await auth.getSession();
  if (error) throw error;
  return data.session?.user;
}
export async function request(user, action, params = {}) {
  const { data: { session } } = await auth.getSession();
  if (!session || session.user.id !== user.id) throw Error("auth");
  const response = await fetch(base + "/functions/v1/premium", {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: "Bearer " + session.access_token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ ...params, action }),
    signal: AbortSignal.timeout(18000),
  });
  const result = await response.json();
  if (!response.ok) throw Error(result.error || "unavailable");
  if ((await account())?.id !== user.id) throw Error("auth");
  return result;
}
export function best(...sources) {
  const out = {};
  for (const l of window.NC_DATA.lessons) {
    const n = Math.max(
      0,
      ...sources.map((s) => [1, 2, 3].includes(s?.[l.id]) ? s[l.id] : 0),
    );
    if (n) out[l.id] = n;
  }
  return out;
}
export async function sync(user, imported = {}) {
  const k = profileKey(user.id);
  const { scores } = await request(user, "sync", {
    scores: best(readLocal(k).done, imported),
  });
  const local = readLocal(k);
  local.done = best(local.done, scores);
  localStorage.setItem(k, JSON.stringify(local));
  return local.done;
}
