import { cookies } from "next/headers";
import { auth } from "@/auth";
import { db, isDbOnline } from "@/lib/db";
import { parseGuestSessionCookie } from "@/lib/guest-session";
import { createClient } from "@/lib/supabase/server";

export interface AuthenticatedAppUser {
  id: string;
  email: string;
  name: string | null;
  role: string;
  isGuest: boolean;
  provider: "supabase" | "nextauth" | "guest";
}

/**
 * Resolves the signed-in user consistently across server components and server
 * actions (Supabase -> NextAuth -> validated templix_guest_session cookie).
 */
export async function getAuthenticatedAppUser(): Promise<AuthenticatedAppUser | null> {
  const supabase = await createClient();
  if (supabase) {
    try {
      const {
        data: { user: sbUser },
      } = await supabase.auth.getUser();
      if (sbUser) {
        return {
          id: sbUser.id,
          email: sbUser.email ?? `${sbUser.id}@users.templix.local`,
          name:
            (sbUser.user_metadata?.full_name as string | undefined) ??
            (sbUser.user_metadata?.name as string | undefined) ??
            null,
          role: "USER",
          isGuest: false,
          provider: "supabase",
        };
      }
    } catch {
      // Fall through to NextAuth / guest cookie if Supabase is temporarily unreachable
    }
  }

  const naSession = await auth();
  if (naSession?.user?.id) {
    return {
      id: naSession.user.id,
      email: naSession.user.email ?? `${naSession.user.id}@users.templix.local`,
      name: naSession.user.name ?? null,
      role: (naSession.user.role as string) || "USER",
      isGuest: false,
      provider: "nextauth",
    };
  }

  const cookieStore = await cookies();
  const guest = parseGuestSessionCookie(cookieStore.get("templix_guest_session")?.value);
  if (guest) {
    return {
      id: guest.id,
      email: guest.email,
      name: guest.name,
      role: guest.role,
      isGuest: true,
      provider: "guest",
    };
  }

  return null;
}

/**
 * Resolves the Prisma `User.id` backing an authenticated app user so foreign-key
 * relations (`Document.userId`, `Favorite.userId`) never fail for Supabase or
 * guest accounts when PostgreSQL is configured.
 */
export async function resolveDbUserId(
  user: AuthenticatedAppUser,
  createIfMissing = false
): Promise<string | null> {
  if (!isDbOnline || !process.env.DATABASE_URL) return null;

  try {
    const byId = await db.user.findUnique({ where: { id: user.id }, select: { id: true } });
    if (byId) return byId.id;

    // Guests share synthetic/browser emails and should scope strictly by guest id
    // unless no conflict exists; real accounts can also match by verified email.
    if (!user.isGuest && user.email) {
      const byEmail = await db.user.findUnique({
        where: { email: user.email },
        select: { id: true },
      });
      if (byEmail) return byEmail.id;
    }

    if (!createIfMissing) return null;

    const safeEmail = user.isGuest
      ? `${user.id}@guest.templix.local`
      : user.email || `${user.id}@users.templix.local`;

    const existingSafe = await db.user.findUnique({
      where: { email: safeEmail },
      select: { id: true },
    });
    if (existingSafe) return existingSafe.id;

    const created = await db.user.create({
      data: {
        id: user.id,
        email: safeEmail,
        name: user.name ?? undefined,
      },
      select: { id: true },
    });
    return created.id;
  } catch {
    return null;
  }
}
