"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, FileText } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { searchIndex } from "@/data/search-index";
import { getPostHref } from "@/lib/routes";

interface SearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return searchIndex.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.topics.some((t) => t.toLowerCase().includes(q))
    );
  }, [query]);

  const getHref = (item: (typeof searchIndex)[0]) => {
    if (item.type === "memo") return getPostHref("memos", item.slug);
    if (item.type === "writing") return getPostHref("writing", item.slug);
    return getPostHref("research", item.slug);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-0 overflow-hidden p-0 sm:max-w-lg">
        <DialogHeader className="border-b border-border px-4 py-3">
          <DialogTitle className="sr-only">Search</DialogTitle>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search research, memos, writing..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="border-0 pl-9 shadow-none focus-visible:ring-0"
              autoFocus
            />
          </div>
        </DialogHeader>
        <div className="max-h-80 overflow-y-auto p-2">
          {query.trim() && results.length === 0 && (
            <p className="px-3 py-8 text-center text-sm text-muted-foreground">
              No results found for &ldquo;{query}&rdquo;
            </p>
          )}
          {results.map((item) => (
            <Link
              key={`${item.type}-${item.slug}`}
              href={getHref(item)}
              onClick={() => onOpenChange(false)}
              className="flex items-start gap-3 rounded-md px-3 py-2.5 transition-colors hover:bg-hover"
            >
              <FileText className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">{item.title}</p>
                <p className="text-xs text-muted-foreground line-clamp-1">
                  {item.summary}
                </p>
              </div>
            </Link>
          ))}
          {!query.trim() && (
            <p className="px-3 py-8 text-center text-sm text-muted-foreground">
              Search across research, investment memos, and writing
            </p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
