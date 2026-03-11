"use client";

import { useState, useMemo, useCallback } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Code2,
  Search,
  X,
  Globe,
  ExternalLink,
  Users,
  Zap,
  TrendingUp,
} from "lucide-react";
import { CodePreview } from "@/features/snippet/components/CodePreview";
import { useDebounce } from "@/components/useDenounce";
import { SnippetGridSkeleton } from "@/features/snippet/components/SnippetSkeleton";

// ─── Types ────────────────────────────────────────────────────────────────────

interface PublicSnippet {
  id: string;
  title: string;
  language: string;
  description: string | null;
  code: string;
  created_at: string;
  profiles: {
    username: string;
    display_name: string;
  } | null;
}

// ─── API ──────────────────────────────────────────────────────────────────────

async function getAllPublicSnippets(): Promise<PublicSnippet[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("snippets")
    .select(
      `
      id,
      title,
      language,
      description,
      code,
      created_at,
      profiles (
        username,
        display_name
      )
    `,
    )
    .eq("is_public", true)
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return (data ?? []).map((s) => ({
    ...s,
    profiles: s.profiles?.[0] ?? null,
  }));
}

function useAllPublicSnippets() {
  return useQuery({
    queryKey: ["public-snippets-home"],
    queryFn: getAllPublicSnippets,
    staleTime: 60 * 1000,
  });
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

const LANGUAGE_COLORS: Record<string, string> = {
  typescript: "bg-blue-100 text-blue-700",
  javascript: "bg-yellow-100 text-yellow-700",
  python: "bg-green-100 text-green-700",
  bash: "bg-gray-100 text-gray-700",
  sql: "bg-purple-100 text-purple-700",
  css: "bg-pink-100 text-pink-700",
  html: "bg-orange-100 text-orange-700",
  rust: "bg-amber-100 text-amber-700",
  go: "bg-cyan-100 text-cyan-700",
  java: "bg-red-100 text-red-700",
};

function langColor(lang: string) {
  return LANGUAGE_COLORS[lang.toLowerCase()] ?? "bg-gray-100 text-gray-600";
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function PublicNavbar() {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 bg-gray-900 rounded-md flex items-center justify-center">
            <Code2 className="w-4 h-4 text-white" />
          </div>
          <span className="font-semibold text-gray-900 text-sm">
            SnippetVault
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <Link href="/login">
            <Button variant="ghost" size="sm" className="text-sm">
              Log in
            </Button>
          </Link>
          <Link href="/signup">
            <Button
              size="sm"
              className="text-sm bg-orange-500 hover:bg-orange-600 text-white"
            >
              Sign up
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}

function HeroBanner({
  total,
  languages,
}: {
  total: number;
  languages: number;
}) {
  return (
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Globe className="w-4 h-4 text-orange-400" />
              <span className="text-xs font-medium text-orange-500 uppercase tracking-wider">
                Public Snippets
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight">
              Explore code snippets
              <br className="hidden sm:block" /> shared by the community
            </h1>
            <p className="mt-2 text-sm text-gray-500 max-w-md">
              Browse, copy, and learn from real code shared publicly by
              developers on SnippetVault.
            </p>
          </div>

          <div className="flex gap-5 sm:gap-8">
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">{total}</p>
              <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
                <Zap className="w-3 h-3 text-orange-400" /> Snippets
              </p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">{languages}</p>
              <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
                <TrendingUp className="w-3 h-3 text-orange-400" /> Languages
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SnippetCard({ snippet }: { snippet: PublicSnippet }) {
  const author = snippet.profiles;
  // Cap to 12 lines so cards stay a consistent height
  const previewCode = snippet.code.split("\n").slice(0, 12).join("\n");

  return (
    <article className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:border-gray-300 hover:shadow-md transition-all duration-150 flex flex-col">
      {/* Header */}
      <div className="px-4 pt-4 pb-3 border-b border-gray-100">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="font-semibold text-gray-900 text-sm leading-snug truncate">
              {snippet.title}
            </h3>
            {snippet.description && (
              <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">
                {snippet.description}
              </p>
            )}
          </div>
          <Badge
            variant="secondary"
            className={`shrink-0 text-[10px] px-2 py-0.5 font-medium rounded-md ${langColor(
              snippet.language,
            )}`}
          >
            {snippet.language}
          </Badge>
        </div>
      </div>

      {/* Code preview — reuses your existing CodePreview component.
          pointer-events-none + max-h makes it a read-only, capped preview. */}
      <div className="flex-1 overflow-hidden pointer-events-none select-none max-h-52">
        <CodePreview
          code={previewCode}
          language={snippet.language}
          showCopy={false}
        />
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between">
        {author ? (
          <Link
            href={`/u/${author.username}`}
            className="flex items-center gap-2 group/author pointer-events-auto"
          >
            <div className="w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
              <span className="text-[8px] font-bold text-orange-600">
                {getInitials(author.display_name)}
              </span>
            </div>
            <span className="text-xs text-gray-500 group-hover/author:text-gray-800 transition-colors">
              {author.display_name}
            </span>
          </Link>
        ) : (
          <span className="text-xs text-gray-400 flex items-center gap-1">
            <Users className="w-3 h-3" /> Anonymous
          </span>
        )}

        <div className="flex items-center gap-2">
          <span className="text-[10px] text-gray-400">
            {formatDate(snippet.created_at)}
          </span>
          <Link
            href={`/s/${snippet.id}`}
            className="p-1 rounded-md text-gray-300 hover:text-orange-500 hover:bg-orange-50 transition-colors pointer-events-auto"
            title="View snippet"
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

// Standalone empty state for the public page — mirrors your EmptyState's
// visual style but without the Zustand dependency (no store here).
function PublicEmptyState({
  hasFilters,
  onClear,
}: {
  hasFilters: boolean;
  onClear: () => void;
}) {
  return (
    <div className="col-span-full flex flex-col items-center justify-center py-20 px-4 text-center">
      <div
        className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 ${
          hasFilters ? "bg-gray-100" : "bg-orange-50 border border-orange-100"
        }`}
      >
        <Code2
          className={`w-6 h-6 ${hasFilters ? "text-gray-400" : "text-orange-400"}`}
        />
      </div>
      <h3 className="font-semibold text-gray-800 mb-1">
        {hasFilters ? "No snippets found" : "No public snippets yet"}
      </h3>
      <p className="text-sm text-gray-500 max-w-xs mb-5">
        {hasFilters
          ? "No snippets match your current search or filter. Try adjusting them."
          : "Be the first to share a snippet with the community!"}
      </p>
      {hasFilters ? (
        <Button
          variant="outline"
          size="sm"
          onClick={onClear}
          className="text-orange-500 border-orange-200 hover:bg-orange-50 hover:border-orange-300"
        >
          Clear filters
        </Button>
      ) : (
        <Link href="/signup">
          <Button
            size="sm"
            className="bg-orange-500 hover:bg-orange-600 text-white gap-1.5"
          >
            Get started
          </Button>
        </Link>
      )}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLang, setSelectedLang] = useState<string | null>(null);

  // Match your useDebounce signature: (value, delay, callback)
  useDebounce(
    searchInput,
    300,
    useCallback((v: string) => setSearchQuery(v), []),
  );

  const { data: snippets = [], isLoading } = useAllPublicSnippets();

  const languages = useMemo(() => {
    const langs = new Set(snippets.map((s) => s.language.toLowerCase()));
    return Array.from(langs).sort();
  }, [snippets]);

  const filtered = useMemo(() => {
    let list = snippets;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.language.toLowerCase().includes(q) ||
          (s.description ?? "").toLowerCase().includes(q) ||
          (s.profiles?.display_name ?? "").toLowerCase().includes(q),
      );
    }
    if (selectedLang) {
      list = list.filter((s) => s.language.toLowerCase() === selectedLang);
    }
    return list;
  }, [snippets, searchQuery, selectedLang]);

  const hasFilters = !!searchQuery.trim() || !!selectedLang;

  const clearFilters = () => {
    setSearchInput("");
    setSearchQuery("");
    setSelectedLang(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <PublicNavbar />

      <HeroBanner total={snippets.length} languages={languages.length} />

      {/* Sticky search + filter bar */}
      <div className="bg-white border-b border-gray-200 sticky top-14 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search snippets, authors, languages…"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="pl-9 pr-8 h-9 text-sm bg-gray-50 border-gray-200 focus:bg-white focus-visible:ring-orange-300"
            />
            {searchInput && (
              <button
                onClick={() => {
                  setSearchInput("");
                  setSearchQuery("");
                }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Language pills */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              onClick={() => setSelectedLang(null)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                !selectedLang
                  ? "bg-orange-500 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              All
            </button>
            {languages.map((lang) => (
              <button
                key={lang}
                onClick={() =>
                  setSelectedLang(selectedLang === lang ? null : lang)
                }
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors capitalize ${
                  selectedLang === lang
                    ? "bg-orange-500 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 pb-16">
        {/* Result count + clear */}
        {!isLoading && snippets.length > 0 && (
          <div className="flex items-center justify-between mb-4">
            <p className="text-xs text-gray-400">
              {hasFilters
                ? `${filtered.length} of ${snippets.length} snippets`
                : `${snippets.length} snippet${snippets.length !== 1 ? "s" : ""}`}
            </p>
            {hasFilters && (
              <button
                onClick={clearFilters}
                className="text-xs text-gray-500 hover:text-orange-500 flex items-center gap-1 transition-colors"
              >
                <X className="w-3 h-3" /> Clear filters
              </button>
            )}
          </div>
        )}

        {isLoading ? (
          // Reuse your existing skeleton
          <SnippetGridSkeleton />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.length === 0 ? (
              <PublicEmptyState
                hasFilters={hasFilters}
                onClear={clearFilters}
              />
            ) : (
              filtered.map((snippet) => (
                <SnippetCard key={snippet.id} snippet={snippet} />
              ))
            )}
          </div>
        )}
      </main>
    </div>
  );
}
