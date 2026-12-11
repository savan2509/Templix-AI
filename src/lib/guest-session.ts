export interface GuestSessionUser {
  id: string;
  email: string;
  name: string | null;
  role: string;
}

/**
 * Parses and validates the `templix_guest_session` cookie consistently across
 * proxy middleware, login, editor, and dashboard so malformed cookies cannot
 * trigger redirect loops.
 */
export function parseGuestSessionCookie(raw: string | undefined): GuestSessionUser | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(decodeURIComponent(raw));
    if (!parsed || typeof parsed !== "object" || typeof parsed.id !== "string" || !parsed.id.trim()) {
      return null;
    }
    return {
      id: parsed.id,
      email: typeof parsed.email === "string" && parsed.email ? parsed.email : "creator@templix-ai.local",
      name: typeof parsed.name === "string" && parsed.name ? parsed.name : null,
      role: typeof parsed.role === "string" && parsed.role ? parsed.role : "USER",
    };
  } catch {
    return null;
  }
}
