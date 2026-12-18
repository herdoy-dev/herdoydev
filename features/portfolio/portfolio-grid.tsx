"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/shared/project-card";
import { projects, projectCategories } from "@/constants/projects";
import { cycleColor } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { ProjectCategory } from "@/types";

type Filter = ProjectCategory | "All";

export function PortfolioGrid() {
  const [filter, setFilter] = useState<Filter>("All");
  const filtered =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <div>
      {/* filters */}
      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2"
      >
        {projectCategories.map((cat) => {
          const active = filter === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              aria-pressed={active}
              className={cn(
                "rounded-full border-2 border-ink px-4 py-1 font-display text-[0.9375rem] font-bold uppercase tracking-[0.06em] text-ink shadow-[0_2px_0_var(--color-ink)]",
                active ? "bg-yellow" : "bg-white hover:bg-sky-light"
              )}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* grid */}
      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} color={cycleColor(projects.indexOf(project))} />
          </li>
        ))}
      </ul>

      <p aria-live="polite" className="mt-5 font-bold">
        {filtered.length === 0 ? "No projects in this category yet." : ""}
      </p>
    </div>
  );
}
