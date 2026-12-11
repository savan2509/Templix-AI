"use server";

import crypto from "node:crypto";
import { revalidatePath } from "next/cache";
import { db, isDbOnline } from "@/lib/db";
import { getAuthenticatedAppUser, resolveDbUserId } from "@/lib/auth-user";
import { getRewritePrompt, PromptVersion } from "./prompts";

export interface SaveDocumentResult {
  success: boolean;
  id?: string;
  storage?: "db" | "local";
  error?: string;
}

export async function saveDocumentAction(
  docId: string,
  title: string,
  content: any,
  locale = "en"
): Promise<SaveDocumentResult> {
  try {
    const user = await getAuthenticatedAppUser();
    if (!user) {
      return { success: false, error: "Please sign in to save documents." };
    }

    const safeTitle = (title || "").trim() || "Untitled Document";
    const isNew = !docId || docId === "new" || docId.startsWith("new-");
    const isLocalId = docId.startsWith("local_");

    if (!isLocalId && isDbOnline && process.env.DATABASE_URL) {
      const dbUserId = await resolveDbUserId(user, true);
      if (dbUserId) {
        if (isNew) {
          const doc = await db.document.create({
            data: {
              title: safeTitle,
              content: content as any,
              userId: dbUserId,
            },
          });
          revalidatePath(`/${locale}/dashboard`);
          return { success: true, id: doc.id, storage: "db" };
        }

        const updated = await db.document.updateMany({
          where: {
            id: docId,
            userId: dbUserId,
          },
          data: {
            title: safeTitle,
            content: content as any,
          },
        });

        if (updated.count > 0) {
          revalidatePath(`/${locale}/dashboard`);
          return { success: true, id: docId, storage: "db" };
        }

        const created = await db.document.create({
          data: {
            title: safeTitle,
            content: content as any,
            userId: dbUserId,
          },
        });
        revalidatePath(`/${locale}/dashboard`);
        return { success: true, id: created.id, storage: "db" };
      }
    }

    // Offline / local workspace fallback: persist cleanly under a local_ id
    // managed by EditorCanvas & DashboardWorkspace in the user's browser.
    const localId = isLocalId
      ? docId
      : `local_${crypto.randomBytes(6).toString("hex")}`;
    return { success: true, id: localId, storage: "local" };
  } catch (error) {
    console.error("Failed to execute saveDocumentAction Server Action:", error);
    return { success: false, error: "Could not save document right now." };
  }
}

export async function duplicateDocumentAction(
  docId: string,
  locale = "en"
): Promise<{ success: boolean; id?: string; error?: string }> {
  try {
    const user = await getAuthenticatedAppUser();
    if (!user) return { success: false, error: "Sign in required." };
    if (!isDbOnline || !process.env.DATABASE_URL) {
      return { success: false, error: "Database unavailable." };
    }
    const dbUserId = await resolveDbUserId(user, false);
    if (!dbUserId) return { success: false, error: "Account record not found." };

    const existing = await db.document.findFirst({
      where: { id: docId, userId: dbUserId },
    });
    if (!existing) return { success: false, error: "Document not found." };

    const copy = await db.document.create({
      data: {
        title: `${existing.title} (Copy)`,
        content: existing.content as any,
        userId: dbUserId,
      },
    });
    revalidatePath(`/${locale}/dashboard`);
    return { success: true, id: copy.id };
  } catch {
    return { success: false, error: "Failed to duplicate document." };
  }
}

export async function rewriteTextAction(
  text: string,
  version: PromptVersion = "v2",
  tone: string = "professional"
): Promise<{ success: boolean; result?: string; error?: string }> {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("No GEMINI_API_KEY defined, running simulated response rewrite.");
      const cleanText = text.replace(/<\/?[^>]+(>|$)/g, "");
      const simulatedText = `[AI ${tone} rewrite stub (Prompt ${version})] ${cleanText}`;
      return { success: true, result: simulatedText };
    }

    const promptText = getRewritePrompt(text, version, tone);
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: promptText }],
          },
        ],
      }),
    });

    if (!res.ok) {
      const errDetail = await res.text();
      throw new Error(`Gemini API error (Status ${res.status}): ${errDetail}`);
    }

    const data = await res.json();
    const output = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!output) {
      throw new Error("No content candidates returned from Gemini API.");
    }

    return { success: true, result: output.trim() };
  } catch (err: any) {
    console.error("Failed to execute rewriteTextAction Server Action:", err);
    return { success: false, error: err.message || "Failed to process text." };
  }
}
