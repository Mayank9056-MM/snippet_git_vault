"use client";

import { Loader2, Trash2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Snippet } from "@/types/snippet/snippet.types";
import { useDeleteSnippet } from "../hooks/useDeleteSnippet";
import { useSnippetStore } from "../store/snippet-store";

interface DeleteConfirmDialogProps {
  snippet: Snippet | null;
  open: boolean;
  onClose: () => void;
}

export function DeleteConfirmDialog({
  snippet,
  open,
  onClose,
}: DeleteConfirmDialogProps) {
  const deleteMutation = useDeleteSnippet();
  const setActiveSnippetId = useSnippetStore((s) => s.setActiveSnippetId);

  const handleDelete = async () => {
    if (!snippet) return;
    await deleteMutation.mutateAsync(snippet.id);
    setActiveSnippetId(null);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center mb-2">
            <Trash2 className="w-5 h-5 text-red-500" />
          </div>
          <DialogTitle>Delete snippet?</DialogTitle>
          <DialogDescription className="text-sm text-gray-500">
            <span className="font-medium text-gray-800">
              &quot;{snippet?.title}&quot;
            </span>{" "}
            will be permanently deleted and cannot be recovered.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="gap-2 sm:gap-0">
          <Button
            variant="outline"
            size="sm"
            onClick={onClose}
            disabled={deleteMutation.isPending}
          >
            Cancel
          </Button>
          <Button
            size="sm"
            onClick={handleDelete}
            disabled={deleteMutation.isPending}
            className="bg-red-500 hover:bg-red-600 text-white"
          >
            {deleteMutation.isPending ? (
              <>
                <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" />
                Deleting…
              </>
            ) : (
              "Delete"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
