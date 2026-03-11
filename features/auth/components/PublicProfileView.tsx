"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Code2, Copy, Check, Globe, Calendar,
  Hash, ExternalLink, ChevronLeft,
} from "lucide-react";
import { LanguageBadge } from "@/features/snippet/components/LanguageBadge";

// ─── Types (matches getPublicUserSnippets return shape) ─────────────────────
interface PublicSnippet {
  id: string;
  title: string;
  language: string;
  description?: string | null;
  created_at: string;
}

interface PublicProfile {
  username: string;
  display_name: string;
  snippets: PublicSnippet[];
}

// ─── Helpers ────────────────────────────────────────────────────────────────
function getInitials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

// Deterministic avatar colour from username
const AVATAR_PALETTES = [
  "from-orange-400 to-rose-500",
  "from-violet-400 to-indigo-500",
  "from-emerald-400 to-teal-500",
  "from-sky-400 to-blue-500",
  "from-amber-400 to-orange-500",
];
function avatarGradient(username: string) {
  const idx =
    username.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0) %
    AVATAR_PALETTES.length;
  return AVATAR_PALETTES[idx];
}

// ─── Snippet card ────────────────────────────────────────────────────────────
function PublicSnippetCard({ snippet }: { snippet: PublicSnippet }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    // We don't have the full code here — open the snippet page instead
    // (copy is on the full snippet page /s/[id])
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Link
      href={`/s/${snippet.id}`}
      className="group block bg-white rounded-2xl border border-gray-200 hover:border-orange-300
        hover:shadow-md hover:shadow-orange-100/50 transition-all duration-150 overflow-hidden"
    >
      <div className="p-5">
        {/* Language + date row */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <LanguageBadge language={snippet.language} />
          <span className="text-xs text-gray-400 font-mono shrink-0">
            {formatDate(snippet.created_at)}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-semibold text-gray-900 text-sm leading-snug mb-1.5 
          group-hover:text-orange-600 transition-colors line-clamp-2">
          {snippet.title}
        </h3>

        {/* Description */}
        {snippet.description && (
          <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
            {snippet.description}
          </p>
        )}
      </div>

      {/* Footer */}
      <div className="px-5 py-3 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs text-gray-400">
          <Globe className="w-3 h-3" />
          <span>Public</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-orange-500 font-medium
          opacity-0 group-hover:opacity-100 transition-opacity">
          <ExternalLink className="w-3 h-3" />
          View snippet
        </div>
      </div>
    </Link>
  );
}

// ─── Empty state ─────────────────────────────────────────────────────────────
function EmptySnippets({ name }: { name: string }) {
  return (
    <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
      <div className="w-14 h-14 rounded-2xl bg-gray-100 border border-gray-200
        flex items-center justify-center mb-4">
        <Code2 className="w-6 h-6 text-gray-300" />
      </div>
      <p className="text-sm font-semibold text-gray-600 mb-1">
        No public snippets yet
      </p>
      <p className="text-xs text-gray-400">
        {name} hasn&apos;t shared any snippets publicly.
      </p>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
export function PublicProfileView({ profile }: { profile: PublicProfile }) {
  const { username, display_name, snippets } = profile;
  const initials = getInitials(display_name);
  const gradient = avatarGradient(username);
  const snippetCount = snippets?.length ?? 0;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ── Top nav bar ─────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-orange-500 flex items-center justify-center shadow-sm shadow-orange-200">
              <Code2 className="w-4 h-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="font-bold text-gray-900 text-sm tracking-tight hidden sm:block">
              SnippetVault
            </span>
          </Link>

          {/* Back button — shown only when there's browser history */}
          <button
            onClick={() => window.history.back()}
            className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-800
              px-3 py-1.5 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            Back
          </button>
        </div>
      </header>

      {/* ── Profile hero ────────────────────────────────────────────────── */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <div className="flex flex-col sm:flex-row items-center sm:items-end gap-5 sm:gap-7">
            {/* Avatar */}
            <div className={`w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-gradient-to-br ${gradient}
              flex items-center justify-center shadow-lg shrink-0`}>
              <span className="text-white font-black text-2xl sm:text-3xl tracking-tight select-none">
                {initials}
              </span>
            </div>

            {/* Info */}
            <div className="text-center sm:text-left flex-1 min-w-0">
              <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight leading-none mb-1">
                {display_name}
              </h1>
              <p className="text-sm text-gray-500 font-mono mb-4">
                @{username}
              </p>

              {/* Stats */}
              <div className="flex items-center justify-center sm:justify-start gap-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-7 h-7 rounded-lg bg-orange-50 flex items-center justify-center">
                    <Hash className="w-3.5 h-3.5 text-orange-500" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900 leading-none">
                      {snippetCount}
                    </p>
                    <p className="text-xs text-gray-400">
                      {snippetCount === 1 ? "snippet" : "snippets"}
                    </p>
                  </div>
                </div>

                <div className="w-px h-8 bg-gray-200" />

                <div className="flex items-center gap-1.5">
                  <div className="w-7 h-7 rounded-lg bg-emerald-50 flex items-center justify-center">
                    <Globe className="w-3.5 h-3.5 text-emerald-500" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900 leading-none">
                      Public
                    </p>
                    <p className="text-xs text-gray-400">profile</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Snippets grid ────────────────────────────────────────────────── */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 pb-16">
        {/* Section heading */}
        <div className="flex items-center gap-2 mb-5">
          <Code2 className="w-4 h-4 text-orange-500" />
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider">
            Public Snippets
          </h2>
          {snippetCount > 0 && (
            <span className="ml-auto text-xs text-gray-400">
              {snippetCount} total
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {snippetCount === 0 ? (
            <EmptySnippets name={display_name} />
          ) : (
            snippets.map((snippet) => (
              <PublicSnippetCard key={snippet.id} snippet={snippet} />
            ))
          )}
        </div>
      </main>

      {/* ── Footer ───────────────────────────────────────────────────────── */}
      <footer className="border-t border-gray-200 bg-white py-6">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          <p className="text-xs text-gray-400">
            Profile powered by{" "}
            <Link href="/" className="text-orange-500 hover:text-orange-600 font-semibold transition-colors">
              SnippetVault
            </Link>
          </p>
          <p className="text-xs text-gray-400 font-mono">/{username}</p>
        </div>
      </footer>
    </div>
  );
}