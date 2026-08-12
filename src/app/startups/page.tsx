import type { Metadata } from "next";
import { StartupsTable } from "@/components/startups-table";

export const metadata: Metadata = {
  title: "Startups I'm Tracking",
  description: "A curated list of startups across AI, developer tools, creator economy, and enterprise software that I'm actively researching.",
};

export default function StartupsPage() {
  return (
    <div className="section-padding pt-24">
      <div className="container-wide">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
          Startups I&apos;m Tracking
        </h1>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
          Companies I&apos;m actively researching across AI, developer tools,
          creator economy, and enterprise software.
        </p>
        <div className="mt-12">
          <StartupsTable />
        </div>
      </div>
    </div>
  );
}
