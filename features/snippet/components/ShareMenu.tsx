"use client";

import { useState } from "react";
import {
  Link2,
  Check,
  Mail,
  Loader2,
  X,
  Image as ImageIcon,
  Globe,
  Lock,
  UserPlus,
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Snippet } from "@/types/snippet/snippet.types";
import { useSnippetShares } from "@/features/snippet/hooks/useSnippetShares";
import { useAddShare } from "@/features/snippet/hooks/useAddShare";
import { useRemoveShare } from "@/features/snippet/hooks/useRemoveShare";

interface ShareMenuProps {
  snippet: Snippet;
  trigger: React.ReactNode;
}

export function ShareMenu({ snippet, trigger }: ShareMenuProps) {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [linkCopied, setLinkCopied] = useState(false);
  const [exportLoading, setExportLoading] = useState(false);

  const publicUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/s/${snippet.id}`
      : `/s/${snippet.id}`;

  const { data: shares = [] } = useSnippetShares(open ? snippet.id : null);
  const addShare = useAddShare(snippet.id);
  const removeShare = useRemoveShare(snippet.id);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(publicUrl);
    setLinkCopied(true);
    setTimeout(() => setLinkCopied(false), 2000);
  };

  const handleAddShare = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    addShare.mutate(email.trim(), {
      onSuccess: () => setEmail(""),
    });
  };

  const handleExportImage = async () => {
    setExportLoading(true);
    try {
      const { toPng } = await import("html-to-image");
      const node = document.getElementById(`snippet-code-${snippet.id}`);
      if (!node) return;
      const dataUrl = await toPng(node, { cacheBust: true });
      const link = document.createElement("a");
      link.download = `${snippet.title.replace(/\s+/g, "-").toLowerCase()}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Export failed", err);
    } finally {
      setExportLoading(false);
    }
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>{trigger}</PopoverTrigger>
      <PopoverContent
        align="end"
        side="bottom"
        className="w-80 p-0 shadow-xl border border-gray-200 rounded-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="px-4 py-3 bg-gray-50 border-b border-gray-100">
          <p className="text-sm font-semibold text-gray-900">Share snippet</p>
          <p className="text-xs text-gray-500 mt-0.5 truncate">
            {snippet.title}
          </p>
        </div>

        <div className="p-4 space-y-4">
          {/* ── a) Public URL ──────────────────────────────────────────── */}
          <div className="space-y-2">
            <div className="flex items-center gap-1.5">
              {snippet.is_public ? (
                <Globe className="w-3.5 h-3.5 text-emerald-500" />
              ) : (
                <Lock className="w-3.5 h-3.5 text-gray-400" />
              )}
              <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
                Public URL
              </span>
            </div>

            {snippet.is_public ? (
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-500 font-mono truncate">
                  {publicUrl}
                </div>
                <button
                  onClick={handleCopyLink}
                  className={`shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors
                    ${
                      linkCopied
                        ? "bg-emerald-50 border border-emerald-200 text-emerald-600"
                        : "bg-orange-500 hover:bg-orange-600 text-white"
                    }`}
                >
                  {linkCopied ? (
                    <>
                      <Check className="w-3 h-3" /> Copied!
                    </>
                  ) : (
                    <>
                      <Link2 className="w-3 h-3" /> Copy
                    </>
                  )}
                </button>
              </div>
            ) : (
              <p className="text-xs text-gray-500 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                This snippet is <strong>private</strong>. Make it public to
                share via URL.
              </p>
            )}
          </div>

          <Separator />

          {/* ── b) Share with specific users ──────────────────────────── */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-1.5">
              <UserPlus className="w-3.5 h-3.5 text-gray-500" />
              <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
                Share with user
              </span>
            </div>

            <form onSubmit={handleAddShare} className="flex gap-2">
              <Input
                type="email"
                placeholder="user@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-9 text-xs bg-gray-50 border-gray-200 rounded-lg flex-1
                  focus-visible:ring-1 focus-visible:ring-orange-400 focus-visible:border-orange-400"
              />
              <Button
                type="submit"
                size="sm"
                disabled={addShare.isPending || !email.trim()}
                className="h-9 px-3 bg-orange-500 hover:bg-orange-600 text-white text-xs shrink-0"
              >
                {addShare.isPending ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  "Add"
                )}
              </Button>
            </form>

            {/* Share list */}
            {shares.length > 0 && (
              <div className="space-y-1.5 max-h-28 overflow-y-auto">
                {shares.map((share: any) => (
                  <div
                    key={share.id}
                    className="flex items-center justify-between gap-2 px-2.5 py-1.5 bg-gray-50 rounded-lg"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-gray-800 truncate">
                        {share.profiles?.display_name ?? "—"}
                      </p>
                      <p className="text-xs text-gray-400 truncate">
                        {share.profiles?.email}
                      </p>
                    </div>
                    <button
                      onClick={() => removeShare.mutate(share.id)}
                      className="shrink-0 p-1 rounded text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                      title="Remove access"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <Separator />

          {/* ── c) Export as image ─────────────────────────────────────── */}
          <button
            onClick={handleExportImage}
            disabled={exportLoading}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-gray-200
              hover:border-orange-300 hover:bg-orange-50 transition-colors text-left group"
          >
            <div className="w-7 h-7 rounded-lg bg-gray-100 group-hover:bg-orange-100 flex items-center justify-center shrink-0 transition-colors">
              {exportLoading ? (
                <Loader2 className="w-3.5 h-3.5 text-orange-500 animate-spin" />
              ) : (
                <ImageIcon className="w-3.5 h-3.5 text-gray-500 group-hover:text-orange-500 transition-colors" />
              )}
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-800">
                Export as image
              </p>
              <p className="text-xs text-gray-400">
                Download a styled PNG of this snippet
              </p>
            </div>
          </button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
