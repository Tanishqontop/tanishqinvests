"use client";

import { Share2 } from "lucide-react";

export function ShareButton({ title }: { title: string }) {
  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({ title, url: window.location.href });
    } else {
      await navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <button
      className="flex items-center gap-1 transition-colors hover:text-foreground"
      onClick={handleShare}
    >
      <Share2 className="h-3.5 w-3.5" />
      Share
    </button>
  );
}
