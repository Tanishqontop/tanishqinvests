"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { startups } from "@/data/startups";

const sectors = [...new Set(startups.map((s) => s.sector))].sort();
const stages = [...new Set(startups.map((s) => s.stage))].sort();
const statuses = [...new Set(startups.map((s) => s.status))].sort();

export function StartupsTable() {
  const [search, setSearch] = useState("");
  const [sectorFilter, setSectorFilter] = useState("all");
  const [stageFilter, setStageFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = useMemo(() => {
    return startups.filter((s) => {
      const matchesSearch =
        !search ||
        s.company.toLowerCase().includes(search.toLowerCase()) ||
        s.sector.toLowerCase().includes(search.toLowerCase()) ||
        s.whyInteresting.toLowerCase().includes(search.toLowerCase());
      const matchesSector = sectorFilter === "all" || s.sector === sectorFilter;
      const matchesStage = stageFilter === "all" || s.stage === stageFilter;
      const matchesStatus = statusFilter === "all" || s.status === statusFilter;
      return matchesSearch && matchesSector && matchesStage && matchesStatus;
    });
  }, [search, sectorFilter, stageFilter, statusFilter]);

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search companies..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <Select
            value={sectorFilter}
            onValueChange={(v) => setSectorFilter(v ?? "all")}
          >
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Sector" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Sectors</SelectItem>
              {sectors.map((s) => (
                <SelectItem key={s} value={s}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={stageFilter}
            onValueChange={(v) => setStageFilter(v ?? "all")}
          >
            <SelectTrigger className="w-[130px]">
              <SelectValue placeholder="Stage" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Stages</SelectItem>
              {stages.map((s) => (
                <SelectItem key={s} value={s}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={statusFilter}
            onValueChange={(v) => setStatusFilter(v ?? "all")}
          >
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              {statuses.map((s) => (
                <SelectItem key={s} value={s}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="px-4 py-3 text-left font-medium">Company</th>
              <th className="px-4 py-3 text-left font-medium">Sector</th>
              <th className="px-4 py-3 text-left font-medium">Stage</th>
              <th className="px-4 py-3 text-left font-medium">HQ</th>
              <th className="px-4 py-3 text-left font-medium">Funding</th>
              <th className="hidden px-4 py-3 text-left font-medium lg:table-cell">Lead Investors</th>
              <th className="hidden px-4 py-3 text-left font-medium md:table-cell">Why Interesting</th>
              <th className="px-4 py-3 text-left font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((startup) => (
              <tr
                key={startup.company}
                className="border-b border-border transition-colors hover:bg-hover"
              >
                <td className="px-4 py-3 font-medium">{startup.company}</td>
                <td className="px-4 py-3 text-muted-foreground">{startup.sector}</td>
                <td className="px-4 py-3 text-muted-foreground">{startup.stage}</td>
                <td className="px-4 py-3 text-muted-foreground">{startup.hq}</td>
                <td className="px-4 py-3 text-muted-foreground">{startup.funding}</td>
                <td className="hidden px-4 py-3 text-muted-foreground lg:table-cell">
                  {startup.leadInvestors}
                </td>
                <td className="hidden max-w-xs px-4 py-3 text-muted-foreground md:table-cell">
                  <span className="line-clamp-2">{startup.whyInteresting}</span>
                </td>
                <td className="px-4 py-3">
                  <Badge variant="outline" className="font-normal text-xs">
                    {startup.status}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <p className="px-4 py-12 text-center text-muted-foreground">
            No startups match your filters.
          </p>
        )}
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        Showing {filtered.length} of {startups.length} companies
      </p>
    </div>
  );
}
