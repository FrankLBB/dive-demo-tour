export const ADMIN_TOKEN_KEY = "adminSessionToken";
export const ADMIN_SESSION_EXPIRED_EVENT = "adminsessionexpired";

/**
 * Wie fetch, sendet aber die Admin-Sitzung mit. Für alle Aufrufe im
 * Admin-Bereich verwenden. Lehnt der Server die Sitzung ab, erscheint
 * wieder das Login.
 */
export async function adminFetch(url: string, init: RequestInit = {}): Promise<Response> {
  const headers = new Headers(init.headers);
  const token = sessionStorage.getItem(ADMIN_TOKEN_KEY);
  if (token) headers.set("X-Admin-Token", token);

  const response = await fetch(url, { ...init, headers });

  if (response.status === 401) {
    const body = await response.clone().json().catch(() => null);
    if (body?.code === "ADMIN_AUTH_REQUIRED") {
      sessionStorage.removeItem(ADMIN_TOKEN_KEY);
      window.dispatchEvent(new Event(ADMIN_SESSION_EXPIRED_EVENT));
    }
  }
  return response;
}
