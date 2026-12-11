"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { loadLocalFavorites, setLocalFavorite } from "@/lib/local-workspace";
import { Heart } from "lucide-react";

interface Props {
  templateSlug: string;
  locale: string;
  initialFavorited?: boolean;
  size?: "sm" | "md";
}

// Heart button that toggles a template as a favorite (Supabase synced when
// authenticated with Supabase, with seamless local-workspace fallback).
export default function FavoriteButton({
  templateSlug,
  locale: _locale,
  initialFavorited = false,
  size = "md",
}: Props) {
  const supabase = createClient();
  const [favorited, setFavorited] = useState(initialFavorited);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    const locallyFavorited = loadLocalFavorites().includes(templateSlug);
    setFavorited(locallyFavorited || initialFavorited);

    if (supabase) {
      supabase.auth.getSession().then(({ data: { session } }) => {
        if (!active || !session?.user) return;
        fetch("/api/favorites")
          .then((r) => (r.ok ? r.json() : null))
          .then((data) => {
            if (!active || !Array.isArray(data?.favorites)) return;
            const inDb = data.favorites.includes(templateSlug);
            if (inDb) {
              setFavorited(true);
            }
          })
          .catch(() => {});
      });
    }

    return () => {
      active = false;
    };
  }, [initialFavorited, supabase, templateSlug]);

  const handleToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const isGuest =
      typeof window !== "undefined" && Boolean(localStorage.getItem("templix_guest_user"));

    const toggleLocally = () => {
      const nextState = !favorited;
      setLocalFavorite(templateSlug, nextState);
      setFavorited(nextState);
    };

    if (!supabase || isGuest) {
      toggleLocally();
      return;
    }

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      toggleLocally();
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/favorites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ templateSlug }),
      });
      if (!res.ok) {
        toggleLocally();
        return;
      }
      const data = await res.json();
      const next = Boolean(data.favorited);
      setLocalFavorite(templateSlug, next);
      setFavorited(next);
    } catch {
      toggleLocally();
    } finally {
      setLoading(false);
    }
  };

  const iconSize = size === "sm" ? "h-5 w-5" : "h-6 w-6";
  const btnSize = size === "sm" ? "h-10 w-10 rounded-xl" : "h-12 w-12 rounded-2xl";

  return (
    <button
      id={`favorite-btn-${templateSlug}`}
      onClick={handleToggle}
      disabled={loading}
      aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
      title={favorited ? "Remove from favorites" : "Save to favorites"}
      className={`inline-flex items-center justify-center ${btnSize} transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-400/40 ${
        favorited
          ? "bg-red-50 dark:bg-red-950/30 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/40 border border-red-200 dark:border-red-800/50"
          : "bg-white dark:bg-zinc-800 text-zinc-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 border border-zinc-200 dark:border-zinc-700 hover:border-red-200 dark:hover:border-red-800/50"
      } ${loading ? "opacity-60 cursor-not-allowed scale-95" : "hover:scale-110 active:scale-95"}`}
    >
      <Heart
        className={`${iconSize} transition-all duration-200 ${
          favorited ? "fill-red-500 stroke-red-500" : "fill-transparent"
        }`}
      />
    </button>
  );
}
