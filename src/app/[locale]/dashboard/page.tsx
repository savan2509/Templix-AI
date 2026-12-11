import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { Plus } from "lucide-react";
import { db, isDbOnline } from "@/lib/db";
import { createClient } from "@/lib/supabase/server";
import { getAuthenticatedAppUser, resolveDbUserId } from "@/lib/auth-user";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DashboardWorkspace, {
  type DashboardDocItem,
  type DashboardFavoriteItem,
  type QuickStartTemplateItem,
} from "@/components/DashboardWorkspace";
import { allFallbackTemplates } from "@/data/templates-fallback";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Manage your saved documents, favorite templates, and account settings.",
  robots: {
    index: false,
    follow: false,
  },
};

const QUICK_START_SLUGS = [
  "invoice-plumbing",
  "invoice-freelancer",
  "invoice-timesheet",
  "invoice-catering",
  "event-proposal",
  "invoice-blank",
];

interface DashboardProps {
  params: Promise<{ locale: string }>;
}

export default async function DashboardPage({ params }: DashboardProps) {
  const { locale } = await params;

  const user = await getAuthenticatedAppUser();
  if (!user) {
    redirect(`/${locale}/login`);
  }

  let documents: DashboardDocItem[] = [];
  let favorites: DashboardFavoriteItem[] = [];

  try {
    const dbUserId = await resolveDbUserId(user, false);
    if (dbUserId && isDbOnline && process.env.DATABASE_URL) {
      const dbDocs = await db.document.findMany({
        where: { userId: dbUserId },
        orderBy: { updatedAt: "desc" },
        take: 25,
      });
      documents = dbDocs.map((d) => ({
        id: d.id,
        title: d.title,
        updatedAt: d.updatedAt.toISOString(),
        content: d.content,
        storage: "db",
      }));
    }
  } catch {
    // Database offline — DashboardWorkspace merges browser localStorage drafts cleanly.
  }

  try {
    if (user.provider === "supabase") {
      const supabase = await createClient();
      if (supabase) {
        const { data } = await supabase
          .from("favorites")
          .select("template_slug")
          .eq("user_id", user.id);

        favorites = (data ?? [])
          .map((row: { template_slug: string }) =>
            allFallbackTemplates.find((t: any) => t.slug === row.template_slug)
          )
          .filter(Boolean)
          .map((t: any) => ({
            slug: t.slug,
            categorySlug: t.categorySlug,
            title: t.title,
            description: t.description,
            categoryName: t.categoryName,
          }));
      }
    }
  } catch {
    // `favorites` table absent or unreachable — client local favorites still load cleanly.
  }

  const cookieStore = await cookies();
  const deletedIds = cookieStore.get("deleted_docs")?.value?.split(",") || [];
  documents = documents.filter((doc) => !deletedIds.includes(doc.id));

  const favoriteCatalogIndex: DashboardFavoriteItem[] = allFallbackTemplates.map((t: any) => ({
    slug: t.slug,
    categorySlug: t.categorySlug,
    title: t.title,
    description: t.description,
    categoryName: t.categoryName,
  }));

  const quickTemplates: QuickStartTemplateItem[] = QUICK_START_SLUGS.map((slug) =>
    allFallbackTemplates.find((t: any) => t.slug === slug)
  )
    .filter(Boolean)
    .map((t: any) => ({
      slug: t.slug,
      categorySlug: t.categorySlug,
      title: t.title,
      description: t.description,
      badge: t.categoryName,
    }));

  const deleteDocument = async (formData: FormData) => {
    "use server";
    const id = formData.get("id") as string;
    const loc = (formData.get("locale") as string) || "en";
    if (!id) return;

    const activeUser = await getAuthenticatedAppUser();
    if (!activeUser) return;

    try {
      const dbUserId = await resolveDbUserId(activeUser, false);
      if (dbUserId && isDbOnline && process.env.DATABASE_URL) {
        await db.document.deleteMany({
          where: { id, userId: dbUserId },
        });
      }

      const cs = await cookies();
      const current = cs.get("deleted_docs")?.value || "";
      const ids = new Set(current ? current.split(",") : []);
      ids.add(id);
      cs.set("deleted_docs", Array.from(ids).join(","), { path: "/" });

      revalidatePath(`/${loc}/dashboard`);
    } catch (err) {
      console.error("Failed to delete document", err);
    }
  };

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-zinc-50 dark:bg-zinc-950/20 py-10 transition-colors">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Greeting Profile Card */}
          <div className="p-6 md:p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-blue-500/5 blur-[50px] -z-10" />
            <div className="space-y-1">
              <span className="px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider">
                Workspace
              </span>
              <h1 className="text-2xl font-bold text-zinc-900 dark:text-white md:text-3xl">
                Welcome back, {user.name || user.email?.split("@")[0]}!
              </h1>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Customize saved files, export clean PDF or Word documents, or start a new template.
              </p>
            </div>

            <Link
              href={`/${locale}/templates`}
              className="flex items-center gap-1.5 h-11 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-semibold text-sm shadow-md shadow-blue-500/10 transition-all shrink-0"
            >
              <Plus className="h-4 w-4" />
              <span>Browse All Templates</span>
            </Link>
          </div>

          <DashboardWorkspace
            locale={locale}
            userRole={user.role}
            workspaceMode={user.isGuest ? "Instant Browser Workspace" : "Cloud Account"}
            serverDocuments={documents}
            serverFavorites={favorites}
            favoriteCatalogIndex={favoriteCatalogIndex}
            quickTemplates={quickTemplates}
            deleteServerDocAction={deleteDocument}
          />
        </div>
      </main>

      <Footer />
    </>
  );
}
