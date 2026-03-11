"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  X, Pencil, Trash2, Share2, Clock, Globe,
  Lock, Tag, AlertTriangle, Loader2, Calendar, GripVertical,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { CodePreview } from "./CodePreview";
import { LanguageBadge, VisibilityBadge } from "./LanguageBadge";
import { useSnippet } from "@/features/snippet/hooks/useSnippet";
import { useDeleteSnippet } from "@/features/snippet/hooks/useDeleteSnippet";
import { useSnippetStore } from "@/features/snippet/store/snippet-store";
import { Skeleton } from "@/components/ui/skeleton";
import { ShareMenu } from "./ShareMenu";

const MIN_WIDTH = 360;
const MAX_WIDTH = Math.min(typeof window !== "undefined" ? window.innerWidth - 64 : 960, 960);
const DEFAULT_WIDTH = 480;

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric", month: "short", day: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
}

interface InlineDeleteProps {
  title: string;
  onConfirm: () => void;
  onCancel: () => void;
  isPending: boolean;
}

function InlineDeleteConfirm({ title, onConfirm, onCancel, isPending }: InlineDeleteProps) {
  return (
    <div className="mx-4 mb-2 rounded-xl border border-red-200 bg-red-50 p-4">
      <div className="flex items-start gap-3 mb-3">
        <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center shrink-0 mt-0.5">
          <AlertTriangle className="w-4 h-4 text-red-500" />
        </div>
        <div>
          <p className="text-sm font-semibold text-red-800">Delete this snippet?</p>
          <p className="text-xs text-red-600 mt-0.5 leading-relaxed">
            <span className="font-medium">&quot;{title}&quot;</span> will be permanently deleted and cannot be undone.
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2 justify-end">
        <Button variant="outline" size="sm" onClick={onCancel} disabled={isPending}
          className="h-8 px-3 text-xs border-red-200 text-red-600 hover:bg-red-100 hover:border-red-300">
          Cancel
        </Button>
        <Button size="sm" onClick={onConfirm} disabled={isPending}
          className="h-8 px-3 text-xs bg-red-500 hover:bg-red-600 text-white">
          {isPending
            ? <><Loader2 className="w-3 h-3 mr-1.5 animate-spin" />Deleting…</>
            : <><Trash2 className="w-3 h-3 mr-1.5" />Delete</>}
        </Button>
      </div>
    </div>
  );
}

function DetailSkeleton() {
  return (
    <div className="p-4 space-y-4">
      <div className="flex gap-2">
        <Skeleton className="h-5 w-24 rounded-full" />
        <Skeleton className="h-5 w-16 rounded-full" />
      </div>
      <Skeleton className="h-6 w-3/4 rounded" />
      <Skeleton className="h-4 w-1/2 rounded" />
      <Skeleton className="h-48 w-full rounded-xl" />
      <div className="flex gap-2">
        <Skeleton className="h-5 w-16 rounded-full" />
        <Skeleton className="h-5 w-20 rounded-full" />
      </div>
    </div>
  );
}

// ─── Resize handle ──────────────────────────────────────────────────────────
interface ResizeHandleProps {
  onResize: (delta: number) => void;
  isDragging: boolean;
  setIsDragging: (v: boolean) => void;
}

function ResizeHandle({ onResize, isDragging, setIsDragging }: ResizeHandleProps) {
  const startX = useRef(0);

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      startX.current = e.clientX;
      setIsDragging(true);

      const handleMouseMove = (ev: MouseEvent) => {
        // Panel is on the right → dragging left makes it wider (negative delta)
        const delta = startX.current - ev.clientX;
        startX.current = ev.clientX;
        onResize(delta);
      };

      const handleMouseUp = () => {
        setIsDragging(false);
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("mouseup", handleMouseUp);
      };

      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    },
    [onResize, setIsDragging]
  );

  // Touch support
  const handleTouchStart = useCallback(
    (e: React.TouchEvent) => {
      startX.current = e.touches[0].clientX;
      setIsDragging(true);

      const handleTouchMove = (ev: TouchEvent) => {
        const delta = startX.current - ev.touches[0].clientX;
        startX.current = ev.touches[0].clientX;
        onResize(delta);
      };

      const handleTouchEnd = () => {
        setIsDragging(false);
        window.removeEventListener("touchmove", handleTouchMove);
        window.removeEventListener("touchend", handleTouchEnd);
      };

      window.addEventListener("touchmove", handleTouchMove, { passive: true });
      window.addEventListener("touchend", handleTouchEnd);
    },
    [onResize, setIsDragging]
  );

  return (
    <div
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
      className={`absolute left-0 top-0 bottom-0 w-4 flex items-center justify-center
        cursor-col-resize group z-50 select-none transition-colors
        ${isDragging ? "bg-orange-500/10" : "hover:bg-orange-500/5"}`}
      title="Drag to resize"
    >
      {/* Visual grip line */}
      <div className={`w-0.5 h-12 rounded-full transition-colors
        ${isDragging ? "bg-orange-500" : "bg-gray-300 group-hover:bg-orange-400"}`}
      />
      {/* Grip dots */}
      <GripVertical
        className={`absolute w-3 h-3 transition-colors
          ${isDragging ? "text-orange-500" : "text-gray-400 group-hover:text-orange-400"}`}
      />
    </div>
  );
}

// ─── Main panel ─────────────────────────────────────────────────────────────
export function SnippetDetailPanel() {
  const { activeSnippetId, setActiveSnippetId } = useSnippetStore();
  const router = useRouter();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [panelWidth, setPanelWidth] = useState(DEFAULT_WIDTH);
  const [isDragging, setIsDragging] = useState(false);

  const { data: snippet, isLoading } = useSnippet(activeSnippetId);
  const deleteMutation = useDeleteSnippet();
  const isOpen = !!activeSnippetId;

  // Clamp on window resize
  useEffect(() => {
    const handleResize = () => {
      const max = Math.min(window.innerWidth - 64, 960);
      setPanelWidth((w) => Math.min(w, max));
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleResize = useCallback((delta: number) => {
    const max = Math.min(window.innerWidth - 64, 960);
    setPanelWidth((w) => Math.max(MIN_WIDTH, Math.min(max, w + delta)));
  }, []);

  const handleClose = () => {
    setActiveSnippetId(null);
    setShowDeleteConfirm(false);
  };

  const handleDeleteConfirm = async () => {
    if (!snippet) return;
    await deleteMutation.mutateAsync(snippet.id);
    handleClose();
  };

  const tags = snippet?.snippet_tags?.map((st) => st.tags.name) ?? [];

  return (
    <>
      <style>{`
        .detail-scroll::-webkit-scrollbar { display: none; }
        .detail-scroll { scrollbar-width: none; -ms-overflow-style: none; }

        /* Disable text selection while dragging */
        body.panel-resizing { user-select: none; cursor: col-resize !important; }
        body.panel-resizing * { cursor: col-resize !important; }
      `}</style>

      {/* Apply cursor override to body while dragging */}
      {isDragging && (
        <script
          dangerouslySetInnerHTML={{
            __html: `document.body.classList.add('panel-resizing')`,
          }}
        />
      )}

      <Sheet open={isOpen} onOpenChange={(v) => !v && handleClose()}>
        <SheetContent
          side="right"
          style={{ width: `${panelWidth}px`, maxWidth: "calc(100vw - 64px)" }}
          className="p-0 flex flex-col bg-white border-l border-gray-200 shadow-2xl overflow-hidden transition-none"
          onInteractOutside={handleClose}
        >
          {/* ── Resize handle on the LEFT edge ─────────────────────────── */}
          <ResizeHandle
            onResize={handleResize}
            isDragging={isDragging}
            setIsDragging={(v) => {
              setIsDragging(v);
              if (v) document.body.classList.add("panel-resizing");
              else document.body.classList.remove("panel-resizing");
            }}
          />

          {/* ── Header ─────────────────────────────────────────────────── */}
          <SheetHeader className="flex-row items-center justify-between px-4 py-3 border-b border-gray-100 shrink-0 bg-white z-20 pl-5">
            <SheetTitle className="text-sm font-semibold text-gray-900 truncate pr-2 min-w-0">
              {isLoading
                ? <Skeleton className="h-4 w-40 rounded" />
                : snippet?.title ?? "Snippet detail"
              }
            </SheetTitle>

            <div className="flex items-center gap-1 shrink-0">
              {snippet && (
                <ShareMenu
                  snippet={snippet}
                  trigger={
                    <Button variant="ghost" size="sm"
                      className="h-8 px-2.5 text-gray-500 hover:text-orange-500 hover:bg-orange-50 text-xs gap-1.5">
                      <Share2 className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Share</span>
                    </Button>
                  }
                />
              )}

              <Button variant="ghost" size="sm" onClick={() => snippet && router.push(`/snippets/${snippet.id}/edit`)}
                className="h-8 px-2.5 text-gray-500 hover:text-orange-500 hover:bg-orange-50 text-xs gap-1.5"
                disabled={isLoading || !snippet}>
                <Pencil className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Edit</span>
              </Button>

              <Button variant="ghost" size="sm"
                onClick={() => setShowDeleteConfirm((v) => !v)}
                className={`h-8 px-2.5 text-xs gap-1.5 transition-colors
                  ${showDeleteConfirm
                    ? "text-red-500 bg-red-50 hover:bg-red-100"
                    : "text-gray-500 hover:text-red-500 hover:bg-red-50"}`}
                disabled={isLoading || !snippet}>
                <Trash2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Delete</span>
              </Button>

              <button onClick={handleClose}
                className="ml-1 p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
          </SheetHeader>

          {/* ── Inline delete ───────────────────────────────────────────── */}
          {showDeleteConfirm && snippet && (
            <div className="shrink-0 pt-3 bg-white z-10 border-b border-gray-100">
              <InlineDeleteConfirm
                title={snippet.title}
                onConfirm={handleDeleteConfirm}
                onCancel={() => setShowDeleteConfirm(false)}
                isPending={deleteMutation.isPending}
              />
            </div>
          )}

          {/* ── Scrollable body ─────────────────────────────────────────── */}
          <div className="detail-scroll flex-1 overflow-y-auto overflow-x-hidden min-h-0">
            {isLoading && <DetailSkeleton />}

            {!isLoading && snippet && (
              <div className="p-4 space-y-5 pb-8">
                <div className="flex items-center gap-2 flex-wrap">
                  <LanguageBadge language={snippet.language} />
                  <VisibilityBadge isPublic={snippet.is_public} />
                </div>

                <div>
                  <h2 className="text-base font-bold text-gray-900 leading-snug break-words">
                    {snippet.title}
                  </h2>
                  {snippet.description && (
                    <p className="text-sm text-gray-500 mt-1.5 leading-relaxed break-words">
                      {snippet.description}
                    </p>
                  )}
                </div>

                <div id={`snippet-code-${snippet.id}`} className="w-full overflow-hidden">
                  <CodePreview code={snippet.code} language={snippet.language} showCopy />
                </div>

                {tags.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5">
                      <Tag className="w-3.5 h-3.5 text-gray-400" />
                      <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Tags</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {tags.map((tag) => (
                        <span key={tag}
                          className="px-2.5 py-0.5 bg-gray-100 text-gray-600 rounded-full text-xs font-medium border border-gray-200">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <Separator />

                <div className="space-y-2.5">
                  <div className="flex items-center gap-2">
                    {snippet.is_public
                      ? <Globe className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      : <Lock className="w-3.5 h-3.5 text-gray-400 shrink-0" />}
                    <span className="text-xs text-gray-600">
                      {snippet.is_public
                        ? "Public — visible to anyone with the link"
                        : "Private — only visible to you and shared users"}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                    <span className="text-xs text-gray-500">
                      Created <span className="text-gray-700 font-medium">{formatDate(snippet.created_at)}</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                    <span className="text-xs text-gray-500">
                      Updated <span className="text-gray-700 font-medium">{formatDate(snippet.updated_at)}</span>
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}