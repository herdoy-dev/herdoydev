import Link from "next/link";
import Image from "next/image";
import { Card, type CardColor } from "@/components/ui/card";
import type { Project } from "@/types";

/** A project: the real screenshot in an outlined frame on a coloured card. */
export function ProjectCard({
  project,
  color = "white",
}: {
  project: Project;
  color?: CardColor;
}) {
  return (
    <Card color={color} className="group relative flex h-full flex-col p-4">
      <article className="flex h-full flex-col">
        {project.image ? (
          <div className="frame aspect-[2/1]">
            <Image
              src={project.image}
              alt={`${project.title} — ${project.summary}`}
              fill
              sizes="(min-width: 1024px) 272px, (min-width: 640px) calc(50vw - 3.5rem), calc(100vw - 3.75rem)"
              className="object-cover object-top"
            />
          </div>
        ) : null}
        <p className="mt-3 text-sm font-bold">
          {project.category}
          <span aria-hidden> · </span>
          {project.year}
        </p>
        <h3 className="mt-1 text-2xl">
          <Link
            href={`/portfolio/${project.slug}`}
            className="underline-offset-2 after:absolute after:inset-0 after:rounded-[1.25rem] group-hover:underline"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-4 flex-1 text-sm">{project.summary}</p>
        <p className="mt-3 text-[0.8125rem] font-bold">
          {project.technologies.slice(0, 3).join(", ")}
          {project.technologies.length > 3
            ? ` and ${project.technologies.length - 3} more`
            : ""}
        </p>
      </article>
    </Card>
  );
}
