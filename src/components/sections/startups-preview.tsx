import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/motion";
import { startups } from "@/data/startups";

export function StartupsPreview() {
  const preview = startups.slice(0, 5);

  return (
    <section className="section-padding border-t border-border">
      <div className="container-wide">
        <div className="flex items-end justify-between">
          <SectionHeading
            title="Startups I'm Tracking"
            subtitle="Companies I'm actively researching across AI, dev tools, and enterprise software."
          />
          <Link
            href="/startups"
            className="hidden items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground md:flex"
          >
            View all
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-4 py-3 text-left font-medium">Company</th>
                <th className="px-4 py-3 text-left font-medium">Sector</th>
                <th className="px-4 py-3 text-left font-medium">Stage</th>
                <th className="hidden px-4 py-3 text-left font-medium md:table-cell">Why Interesting</th>
                <th className="px-4 py-3 text-left font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {preview.map((s) => (
                <tr
                  key={s.company}
                  className="border-b border-border transition-colors hover:bg-hover"
                >
                  <td className="px-4 py-3 font-medium">{s.company}</td>
                  <td className="px-4 py-3 text-muted-foreground">{s.sector}</td>
                  <td className="px-4 py-3 text-muted-foreground">{s.stage}</td>
                  <td className="hidden max-w-sm px-4 py-3 text-muted-foreground md:table-cell">
                    <span className="line-clamp-1">{s.whyInteresting}</span>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant="outline" className="text-xs font-normal">
                      {s.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 text-center md:hidden">
          <Link
            href="/startups"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            View full tracker
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
