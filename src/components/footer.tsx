import Link from "next/link";
import { SITE } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-12 md:flex-row md:px-12">
        <p className="text-sm text-muted-foreground">
          © 2026 {SITE.name}
        </p>
        <p className="text-sm text-muted-foreground">
          Built with curiosity.
        </p>
        <div className="flex gap-6">
          <Link
            href={SITE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            LinkedIn
          </Link>
          <Link
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            GitHub
          </Link>
          <Link
            href={`mailto:${SITE.email}`}
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Email
          </Link>
          <Link
            href={`tel:${SITE.phone}`}
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Phone
          </Link>
        </div>
      </div>
    </footer>
  );
}
