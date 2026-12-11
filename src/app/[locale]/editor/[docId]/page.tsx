import { redirect } from "next/navigation";
import { getAuthenticatedAppUser, resolveDbUserId } from "@/lib/auth-user";
import { db, isDbOnline } from "@/lib/db";
import EditorCanvas from "@/features/editor/components/EditorCanvas";

// Static fallback templates to load variables from if DB is absent
import { allFallbackTemplates } from "@/data/templates-fallback";
import { getTemplateValues } from "@/features/templates/sample-values";

interface PageProps {
  params: Promise<{
    locale: string;
    docId: string;
  }>;
  searchParams: Promise<{
    template?: string;
    [key: string]: string | undefined;
  }>;
}

export default async function EditorRoutePage({ params, searchParams }: PageProps) {
  const { locale, docId } = await params;
  const resolvedSearchParams = await searchParams;
  const user = await getAuthenticatedAppUser();

  const isNew = docId === "new";
  const isLocalDoc = docId.startsWith("local_");

  if (!user) {
    const qs = new URLSearchParams();
    Object.entries(resolvedSearchParams).forEach(([k, v]) => {
      if (v !== undefined) qs.set(k, v);
    });
    const nextPath = `/${locale}/editor/${docId}${qs.toString() ? `?${qs.toString()}` : ""}`;
    redirect(`/${locale}/login?next=${encodeURIComponent(nextPath)}`);
  }

  let initialTitle = "Untitled Document";
  let initialContent: any = {
    type: "doc",
    content: [
      {
        type: "paragraph",
        content: [{ type: "text", text: "Start writing your document here..." }],
      },
    ],
  };

  let prefills: Record<string, string> = {};

  Object.entries(resolvedSearchParams).forEach(([key, val]) => {
    if (key.startsWith("field_") && val) {
      prefills[key.replace("field_", "")] = val;
    }
  });

  if (isNew) {
    const templateSlug = resolvedSearchParams.template || "";
    let selectedTemplate: any = allFallbackTemplates.find((t) => t.slug === templateSlug) || null;

    if (isDbOnline && process.env.DATABASE_URL) {
      try {
        const dbTemplate = await db.template.findUnique({
          where: { slug: templateSlug },
        });
        if (dbTemplate) {
          selectedTemplate = {
            slug: dbTemplate.slug,
            title: dbTemplate.title,
            content: dbTemplate.content as any,
          };
        }
      } catch {
        console.warn("DB template load bypass in editor.");
      }
    }

    if (selectedTemplate) {
      initialTitle = selectedTemplate.title;
      initialContent = selectedTemplate.content?.editorState || selectedTemplate.content || initialContent;
      // Layer resolved template defaults underneath URL prefills so tokens
      // absent from the URL (like computed taxAmount) never render raw {{...}}.
      prefills = { ...getTemplateValues(selectedTemplate), ...prefills };
    }
  } else if (!isLocalDoc) {
    const dbUserId = await resolveDbUserId(user, false);
    if (dbUserId) {
      try {
        const doc = await db.document.findFirst({
          where: {
            id: docId,
            userId: dbUserId,
          },
        });

        if (doc) {
          initialTitle = doc.title;
          initialContent = doc.content;
        } else {
          redirect(`/${locale}/dashboard`);
        }
      } catch {
        redirect(`/${locale}/dashboard`);
      }
    } else {
      redirect(`/${locale}/dashboard`);
    }
  }

  return (
    <EditorCanvas
      docId={docId}
      initialTitle={initialTitle}
      initialContent={initialContent}
      prefills={prefills}
      isLoggedIn={true}
    />
  );
}
